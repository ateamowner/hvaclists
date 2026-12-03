import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Privacy Policy: How ${site.name} Handles Quote Form Data`;
const description =
  `How ${site.name} collects quote-form data and shares it with HVAC companies.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy/" },
  ...shareMeta(title, description, "/privacy/"),
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-heading tracking-tight">Privacy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Effective {site.year}.</p>
      <Disclosure className="mt-4" />
      <p className="mt-4 leading-7">
        {site.name} ({site.domain}) is a directory. We collect information so
        we can route a quote request to an HVAC company. We are not that
        company.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">What we collect</h2>
      <p className="mt-3 leading-7">
        From the quote form, required: phone, email, ZIP, service type, timing,
        and privacy consent. SMS consent is visible on the form. Optional
        fields under More details: name, property type, and message. Hidden
        fields may include page URL, city, city slug, state, service, listing
        id, source, gclid, utm_source, utm_medium, and utm_campaign.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">How we use it</h2>
      <p className="mt-3 leading-7">
        The static form posts to Formsubmit, which delivers the request to
        the {site.name} inbox. We share the request with a company that covers your ZIP and service,
        including a paid listing on that URL when one exists. Until a listing
        is live, we still take the request and follow up.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">SMS</h2>
      <p className="mt-3 leading-7">
        SMS consent is optional. If you check it, the company that receives
        your request may text you about that job. Consent is not a condition of
        submitting the form.
      </p>


      <h2 className="mt-8 font-heading text-2xl font-semibold">Cookies and analytics</h2>
      <p className="mt-3 leading-7">
        When a Google Analytics measurement ID is configured for this site, we
        use Google Analytics 4 to count page views and directory lead events
        (call taps, website clicks, profile clicks, and form submissions).
        Google may set cookies such as _ga and _ga_* to tell visits apart. We
        use this so we can show a listed company a monthly count of leads from
        this directory. We do not use these events to invent or estimate
        numbers. If no measurement ID is configured, this site does not load
        Google Analytics.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">What we do not do</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
        <li>We do not take card numbers on this site.</li>
        <li>We do not sell a public people-search list of form submitters.</li>
        <li>We do not publish your request on the city page.</li>
        <li>We do not perform HVAC work ourselves.</li>
      </ul>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Cookies and ads</h2>
      <p className="mt-3 leading-7">
        This site may use cookies and similar storage for basic functions, such
        as the quote form. When ads are shown, third-party vendors, including
        Google, use cookies to serve ads based on a user&apos;s prior visits to
        this website or other websites.
      </p>
      <p className="mt-3 leading-7">
        Google uses the DoubleClick DART cookie to serve ads to you based on
        your visit to this site and other sites on the Internet. You can opt
        out of personalized advertising, including the use of the DART cookie,
        at{" "}
        <a
          href="https://adssettings.google.com"
          className="underline underline-offset-2"
          rel="noopener noreferrer"
        >
          adssettings.google.com
        </a>
        . You can also opt out of some third-party vendors&apos; use of cookies
        for personalized advertising at{" "}
        <a
          href="https://www.aboutads.info/choices/"
          className="underline underline-offset-2"
          rel="noopener noreferrer"
        >
          aboutads.info/choices
        </a>
        .
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Contact</h2>
      <p className="mt-3 leading-7">
        Questions: use the{" "}
        <Link href="/contact/" className="underline underline-offset-2">
          contact form
        </Link>
        . We do not publish a public email address on this site.
      </p>
    </article>
  );
}
