import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Terms of Use: Using the ${site.name} HVAC Company Directory`;
const description = `Terms for using ${site.name}, a directory of HVAC companies. Quote requests are not a contract for work.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms/" },
  ...shareMeta(title, description, "/terms/"),
};

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-heading tracking-tight">Terms of use</h1>
      <p className="mt-4 text-sm text-muted-foreground">Effective {site.year}.</p>
      <Disclosure className="mt-4" />
      <p className="mt-4 leading-7">
        {site.name} ({site.domain}) is a directory of HVAC companies. We are not an HVAC contractor, and we do not perform HVAC work.
        By using this site you agree to these terms.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">The directory, not the contractor</h2>
      <p className="mt-3 leading-7">
        A quote or estimate request on this site is a request for follow-up,
        not a contract for HVAC work. We do not guarantee that a company
        will take the job, the price it may quote, or the quality of any work
        a listed company performs. Listed companies are responsible for their
        own work, licenses, and insurance.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Listings and Featured spots</h2>
      <p className="mt-3 leading-7">
        We publish facts we can cite. We do not invent company names, licenses,
        phones, URLs, years, star ratings, or city-specific prices. Standard
        listings are not for sale. Featured spots are paid advertising, labeled
        on the page, and are not exclusive. There is no lead-count guarantee.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Forms</h2>
      <p className="mt-3 leading-7">
        Form submissions go to the directory inbox through Formsubmit and are
        reviewed. We may share a request with a checked local company so that
        company can contact you about the job. We do not sell your request. See
        the{" "}
        <Link href="/privacy/" className="underline underline-offset-2">
          privacy policy
        </Link>{" "}
        for what we collect.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Accuracy</h2>
      <p className="mt-3 leading-7">
        Public records and company profiles can change. If something on a
        listing is wrong, send a correction through the{" "}
        <Link href="/contact/" className="underline underline-offset-2">
          contact form
        </Link>{" "}
        with the page link and what is wrong. We will check the public source
        again and correct or remove the listing.
      </p>

      <h2 className="mt-8 font-heading text-2xl font-semibold">Contact</h2>
      <p className="mt-3 leading-7">
        Questions: use the{" "}
        <Link href="/contact/" className="underline underline-offset-2">
          contact form
        </Link>
        .
      </p>
    </article>
  );
}
