# Per-company lead tracking

This site can send Google Analytics 4 events so we can show a listed company a monthly count of leads that started on hvaclists.com. Counts are taken from GA4 only. Never invent or estimate a number if GA4 has no data yet.

The tracking code is already in the pages. It stays dark until a measurement ID is set. `NEXT_PUBLIC_GA_ID` is inlined at build time by the GitHub Pages workflow.

## Events

| Event name | When it fires | `company_slug` |
| --- | --- | --- |
| `lead_call` | A visitor taps a `tel:` link | The listed company, or `none` for the site phone |
| `lead_website` | A visitor clicks an outbound company website link | The listed company |
| `lead_profile` | A visitor clicks a BBB or Google Business profile link | The listed company |
| `lead_form_submit` | A visitor submits a quote, estimate, or consult form | The roofer's slug on a per-company estimate form; `none` on generic page forms |
| `company_click` | Fires together with `lead_call`, `lead_website` and `lead_profile` for a listed company's link (not for generic site links) | The listed company (sent as `company`) |

Every event also sends:

- `company_name` (or `none`)
- `city` (the city slug on the page, or `none`)
- `niche` (`hvac`)
- `page_path` (the URL path, added in the browser)

`company_click` sends its own parameters: `company` (company slug), `link_type` (`phone`, `website`, or `profile` for a BBB or Google profile link), `city_page` (the page path the click came from) and `directory` (the site domain). It is sent only when `window.gtag` exists and never blocks the link.

Company slugs are a lowercase, hyphenated form of the company name (letters and numbers only). Example: `Dahm Brothers Roofing` becomes `dahm-brothers-roofing`.

Outbound company website links also get UTM tags, unless the URL already has that tag:

- `utm_source=hvaclists.com`
- `utm_medium=referral`
- `utm_campaign=<city-slug>`
- `utm_content=<company-slug>`

BBB and Google profile links are not tagged with UTMs.

## What Anthony needs to do before counts appear

The code does not create a Google Analytics property and does not invent a measurement ID.

1. Sign in to [Google Analytics](https://analytics.google.com/) with the Google account that should own the properties, usually `owner@ateamcontractings.com`.
2. Create a GA4 property for hvaclists.com (one property per directory site is the cleanest setup for contractor reports).
3. Add a Web data stream for `https://hvaclists.com` and copy the measurement ID (`G-` followed by letters and numbers).
4. In the GitHub repo `ateamowner/hvaclists`, open **Settings → Secrets and variables → Actions → Variables** and add `NEXT_PUBLIC_GA_ID` with that `G-` value. This is a variable, not a secret: the ID is public in the page HTML by design.
5. In `.github/workflows/pages.yml`, add the same variable to the `npm run build` env block (this PR could not change workflow files):

```yaml
      - run: npm run build
        env:
          NEXT_PUBLIC_SITE_URL: https://hvaclists.com
          NEXT_PUBLIC_GA_ID: ${{ vars.NEXT_PUBLIC_GA_ID }}
```

6. Register the custom dimensions below in that GA4 property.
7. After the variable and workflow line are in place, merge this PR (or redeploy `main`) so the Pages build can bake the ID into the static site.

Until step 4 is done, the site loads no Google Analytics script.

## Register custom dimensions

In the GA4 property: **Admin → Data display → Custom definitions → Create custom dimension**. Create these as **Event**-scoped dimensions, using the event parameter of the same name:

| Dimension name | Event parameter | Scope |
| --- | --- | --- |
| Company slug | `company_slug` | Event |
| City | `city` | Event |
| Niche | `niche` | Event |

Optional, same process if you want them as report columns: `company_name` and `page_path`.

Custom dimensions only fill in for events received after they are registered. Register them before (or as soon as) the ID goes live.

## How to read a monthly per-company count

### Exploration (in GA4)

1. Open **Explore → Free form**.
2. Set the date range to This month, or Last month, depending on the pitch.
3. Import the event-scoped dimensions `company_slug`, `city`, and `niche`, plus Event name and Event count. Add Month if you want more than one month in one view.
4. Rows: `company_slug`.
5. Columns: Event name.
6. Values: Event count.
7. Filter: Event name exactly matches `lead_call`, `lead_website`, `lead_profile`, or `lead_form_submit` (include the events you want to show).
8. You can also filter `niche` to `hvac` or `city` to one city slug.

That grid is the per-company monthly count. A Featured ($99/month) conversation can show one company's row: calls, website clicks, profile clicks, and form submissions from this directory.

### Looker Studio (optional)

1. Create a report at [Looker Studio](https://lookerstudio.google.com/) and add a Google Analytics 4 connection to this property.
2. Add a table with Event name, the `company_slug` custom dimension, and a Year-Month date field.
3. Metric: Event count.
4. Filter to the four `lead_*` event names.
5. Share a filtered view, or export a monthly CSV, when talking to a contractor.

## Build notes

The Pages workflow must pass `NEXT_PUBLIC_GA_ID: ${{ vars.NEXT_PUBLIC_GA_ID }}` into `npm run build`. This PR leaves `pages.yml` unchanged because the GitHub token used to open it cannot update workflow files. Add that one line in a follow-up (or by hand) before the first deploy that should load analytics. An unset or invalid value means the gtag loader renders nothing and `npm run build` still passes.
