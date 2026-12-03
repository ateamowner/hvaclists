import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure } from "@/components/disclosure";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const title = `Contact ${site.name}: Reach Us Through the Quote Form`;
const description = `Reach ${site.name} through the quote form on this page. We review every submission.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  ...shareMeta(title, description, "/contact/"),
};

export default function ContactPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-heading tracking-tight">Contact</h1>
      <Disclosure className="mt-4" />
      <p className="mt-4 leading-7">
        Use the form on this page to reach {site.name}. The form posts to
        Formsubmit and is delivered to the directory inbox. We review every
        submission. This is how to reach us; we do not publish a public email
        address on this site.
      </p>
      <p className="mt-3 leading-7">
        If you need HVAC work, include your ZIP, phone, and the service
        you need so we can follow up. For a listing correction, include the
        page link and what is wrong. Read{" "}
        <Link href="/privacy/" className="underline underline-offset-2">
          how we handle form data
        </Link>
        .
      </p>
      <div className="mt-8">
        <QuoteFormLoader />
      </div>
    </article>
  );
}
