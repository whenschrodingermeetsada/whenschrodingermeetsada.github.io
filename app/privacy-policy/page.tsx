import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { contactEmail, contactHref } from "@/data/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | When Schrödinger Meets Ada",
  description: "How When Schrödinger Meets Ada handles contact messages, hosting data, and privacy requests.",
};

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy" intro="This policy explains how information is handled when you read When Schrödinger Meets Ada or contact its author, Regiane Nascimento.">
      <p>Last updated: <time dateTime="2026-12-08">December 8, 2026</time></p>
      <section>
        <h2>Information collected when you visit</h2>
        <p>You can read this publication without creating an account. The site currently has no registration, newsletter signup, comment system, or on-site contact form.</p>
        <p>The site is hosted on GitHub Pages. GitHub may process technical information, such as IP addresses and request information, to deliver and secure the service. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a> for its practices. Hosting records are managed by GitHub rather than through a reader account on this site.</p>
      </section>
      <section>
        <h2>Messages you choose to send</h2>
        <p>If you email the author, your email address, name if provided, and message are used to respond to your inquiry, review a correction, or discuss a story you submit. The publication’s contact mailbox uses Gmail, covered by <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>. Your own email provider may also process the message under its policies.</p>
        <p>Please share only what is needed and avoid sensitive personal information, including information about other people. Sending a story does not by itself grant permission to publish your name or private message; publication permission will be discussed separately.</p>
        <p>Correspondence is kept for as long as reasonably needed to handle the conversation and any related obligations. You can ask for deletion using the contact details on the <Link href="/contact/">Contact page</Link>.</p>
      </section>
      <section>
        <h2>Cookies and analytics today</h2>
        <p>The site currently does not add advertising cookies, analytics trackers, or tracking pixels. Your browser and the hosting service may process technical information needed to load the pages.</p>
      </section>
      <section>
        <h2>External links</h2>
        <p>Articles may link to resources on other websites. Visiting those links takes you to services with their own privacy policies and data practices.</p>
      </section>
      <section>
        <h2>Your choices and privacy requests</h2>
        <p>Depending on where you live and the circumstances, you may have rights to request access to, correction of, or deletion of personal information, or to object to or restrict its use. Contact the author through the <Link href="/contact/">Contact page</Link> for requests concerning messages you have sent. Requests about data independently handled by GitHub or Google should also be directed to the relevant provider.</p>
      </section>
      <section>
        <h2>Changes and contact</h2>
        <p>This policy will be revised when the site’s practices change. The date above indicates the latest revision. For questions about privacy, contact Regiane Nascimento at <a href={contactHref} className="break-all">{contactEmail}</a> or see the <Link href="/contact/">Contact page</Link>.</p>
      </section>
    </InfoPage>
  );
}
