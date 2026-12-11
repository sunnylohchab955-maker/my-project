import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Website Terms | Leviconx",
  description:
    "The terms for using the Leviconx website, sending a project enquiry and working with us.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website is operated by Levicon, a website design studio based in
          Delhi, India. We use it to explain our Shopify, WordPress and
          custom-coded website services, show examples of our work and receive
          project enquiries.
        </p>
        <p>
          By using this website, you agree to these terms. If you do not agree
          with them, please do not use the site.
        </p>
      </>
    ),
  },
  {
    id: "using-the-website",
    title: "Using the website",
    body: (
      <>
        <p>You agree to use this website only for lawful purposes. Please do not:</p>
        <ul>
          <li>try to disrupt the site, its servers or other visitors&apos; use of it;</li>
          <li>try to gain access to parts of the site you are not meant to reach;</li>
          <li>use automated tools to copy the site&apos;s content in bulk.</li>
        </ul>
      </>
    ),
  },
  {
    id: "enquiries-and-projects",
    title: "Enquiries and paid projects",
    body: (
      <>
        <p>
          Sending an enquiry or booking a call with us does not commit you or
          Leviconx to a project. It is simply the first step in a conversation.
        </p>
        <p>
          If we agree to work together, a written proposal or agreement will set
          out the scope of work, fees, deliverables, timelines and any
          cancellation or refund terms. That document applies to the project and
          takes priority over these website terms.
        </p>
      </>
    ),
  },
  {
    id: "portfolio-and-results",
    title: "Portfolio and results",
    body: (
      <>
        <p>
          The projects on this site are examples of work we have done for
          clients. They show what is possible, but they are not a promise of
          similar results. The outcome of any new project depends on its own
          circumstances, such as the products, market, budget and marketing
          behind it.
        </p>
        <p>
          Client names, logos and websites shown on this site belong to their
          respective owners and appear only to illustrate our work.
        </p>
      </>
    ),
  },
  {
    id: "content-and-ownership",
    title: "Website content and ownership",
    body: (
      <>
        <p>
          The text, design, graphics and other material on this website belong to
          Leviconx or its licensors. Please ask us before copying, republishing or
          reusing anything that we own.
        </p>
      </>
    ),
  },
  {
    id: "information-you-send",
    title: "Information you send us",
    body: (
      <>
        <p>
          When you send us a project brief or message, please only share
          information that you are allowed to share. Do not include passwords or
          payment card details in enquiry forms or emails. If we ever need access
          to your accounts for a project, we will agree a secure way to do that.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    body: (
      <>
        <p>
          Our portfolio links to websites run by our clients and other third
          parties. We do not control those sites and are not responsible for
          their content or how they handle your information.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Availability and liability",
    body: (
      <>
        <p>
          We try to keep this website accurate and available, but we cannot
          promise that it will always be error-free or uninterrupted. The
          information on it is general and is not professional advice for your
          specific situation.
        </p>
        <p>
          To the extent the law allows, Leviconx is not liable for losses that
          result from using this website or relying on its content. This does not
          limit any rights you have that cannot be excluded by law.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <>
        <p>
          We may update these terms from time to time. The latest version will
          always be on this page, with the date it was last updated at the top.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <>
        <p>
          These terms are governed by the laws of India. Any dispute about them
          will be handled by the courts of Delhi, India.
        </p>
      </>
    ),
  },
  {
    id: "privacy-and-contact",
    title: "Privacy and contact",
    body: (
      <>
        <p>
          Our <Link href="/privacy">privacy policy</Link> explains how we handle
          personal information. If you have a question about these terms, email
          us at <a href="mailto:leviconx@gmail.com">leviconx@gmail.com</a>.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal"
      title="Website terms"
      intro="The rules for using this website, sending us an enquiry and working with Leviconx."
      updated="December 2026"
      sections={sections}
    />
  );
}