import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { IdentityLine } from "@/components/identity-line";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `About ${site.name}: A Directory of HVAC Companies in Ohio`;
const description = `What ${site.name} is: a directory of HVAC companies, not a contractor. How listings and Featured spots work.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  ...shareMeta(title, description, "/about/"),
};

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-heading tracking-tight">About {site.name}</h1>
      <IdentityLine className="mt-4" />
      <Disclosure className="mt-4" />
      <p className="mt-4 leading-7">
        {site.name} ({site.domain}) is a directory of HVAC companies. We are not an HVAC contractor, and we do not perform HVAC work.
        Paid spots are labeled. We do not invent company names, star ratings,
        or city-specific prices.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">What this site is</h2>
      <p className="mt-3 leading-7">
        Companies appear only after we can cite a public source for the facts we publish. We do not invent company names, licenses, phones, URLs, years, or ratings. Standard listings are free. A company can buy a Featured spot ($99/month). Every Featured spot is labeled “Featured (paid placement)” and sits above standard listings. Featured is not exclusive and has no lead-count guarantee.
      </p>
      <p className="mt-3 leading-7">
        The full method is on{" "}
        <Link href="/how-we-list/" className="underline underline-offset-2">
          How we list companies
        </Link>
        .
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Quote requests</h2>
      <p className="mt-3 leading-7">
        Homeowners use the quote form on a city or service page. The form posts to Formsubmit and is delivered to the directory inbox. We share the request with a company that covers your ZIP and service, including a paid listing on that URL when one exists. Until a listing is live, we still take the request and follow up. We do not take card numbers on the homeowner form.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Contact</h2>
      <p className="mt-3 leading-7">
        Questions about the directory: use the form on the{" "}
        <Link href="/contact/" className="underline underline-offset-2">
          contact page
        </Link>
        . We do not publish a public email address on this site.
      </p>
    </article>
  );
}
