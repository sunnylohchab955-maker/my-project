import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Leviconx",
  description:
    "How Leviconx handles personal information from project enquiries, clients and website visitors.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <p>
          This policy explains how Leviconx, a website design studio based in
          Delhi, India, handles personal information when you visit this
          website, send us an enquiry or work with us on a project.
        </p>
        <p>
          We keep the information we collect to what we need, and we do not sell
          it.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          <strong>When you send an enquiry:</strong> your name, email address,
          phone number, business or brand name, website address, and anything you
          tell us about your project, such as your goals, budget and timeline.
        </p>
        <p>
          <strong>When you become a client:</strong> billing and invoicing
          details, payment records, project messages, and any access you give us
          to your website or store so we can do the work.
        </p>
        <p>
          <strong>When you visit the website:</strong> basic technical
          information that servers normally record, such as your IP address,
          browser type, device and the pages you open.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>reply to your enquiries and prepare proposals;</li>
          <li>design, build and support the websites we agree to deliver;</li>
          <li>send project updates, invoices and other necessary messages;</li>
          <li>keep this website secure and working properly;</li>
          <li>meet our legal, tax and accounting obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We do not sell or rent your personal information. We share it only
          with the services that help us run the business, and only as much as
          they need:
        </p>
        <ul>
          <li>
            <strong>Hosting and website services</strong> that deliver this site
            and process the details you submit through it.
          </li>
          <li>
            <strong>Email and messaging tools</strong>, including email and
            WhatsApp when you choose to contact us there. These platforms handle
            your information under their own privacy terms.
          </li>
          <li>
            <strong>Professional advisers and authorities</strong> where we are
            required to by law, a court order or a legal process.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <p>
          We keep tracking to a minimum. Like most websites, this one may use
          small amounts of browser storage and standard server logs so that pages
          load correctly and the site stays secure.
        </p>

        {/*
          IF YOU USE ANALYTICS OR AD PIXELS (Google Analytics, Meta Pixel etc.),
          delete this comment and add a paragraph here saying which one you use,
          what it measures and how people can turn it off. Also add a cookie banner.
        */}

        <p>
          If we add analytics or advertising tools in the future, we will update
          this page and ask for your consent where the law requires it. You can
          also clear cookies and site data at any time in your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "international",
    title: "Where your information is handled",
    body: (
      <>
        <p>
          Leviconx is based in India, and we work with clients in other countries.
          The services we use may store or process information in countries
          other than your own. When that happens, we only use providers that
          take reasonable steps to protect personal information.
        </p>
      </>
    ),
  },
  {
    id: "retention-and-security",
    title: "Keeping your information safe",
    body: (
      <>
        <p>
          We keep enquiry details for as long as we need them to follow up and
          scope a project, and client records for as long as we need them to
          deliver and support the work. Some records, such as invoices, must be
          kept for longer to meet tax, accounting or legal requirements.
        </p>
        <p>
          We take reasonable steps to protect the information we hold, but no
          online service can be completely secure. Please do not send passwords
          or payment card details by email or through our forms. If we need
          access to your accounts for a project, we will agree a safe way to do
          it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live and the law that applies to you, you may
          be able to:
        </p>
        <ul>
          <li>ask for a copy of the personal information we hold about you;</li>
          <li>ask us to correct information that is wrong or incomplete;</li>
          <li>ask us to delete your information where we have no reason or duty to keep it;</li>
          <li>withdraw your consent to marketing messages at any time.</li>
        </ul>
        <p>
          We will respond as quickly as we reasonably can, and we may ask you to
          confirm who you are before we act on a request.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us and changes to this policy",
    body: (
      <>
        <p>
          To ask a question or make a request about your information, email us
          at <a href="mailto:leviconx@gmail.com">leviconx@gmail.com</a> and tell
          us the email address you used to contact us. You can also call us on{" "}
          <a href="tel:+919654453575">+91 96544 53575</a>.
        </p>
        <p>
          Leviconx, Delhi, India.
        </p>
        <p>
          We may update this policy from time to time. The latest version is
          always on this page, with its date at the top.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal"
      title="Privacy policy"
      intro="How we handle project enquiries, client information and visitor data."
      updated="December 2026"
      sections={sections}
    />
  );
}