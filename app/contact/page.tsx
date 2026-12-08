import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { contactEmail, contactHref } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact | When Schrödinger Meets Ada",
  description: "Contact Regiane Nascimento with questions, article corrections, personal stories, or privacy requests for When Schrödinger Meets Ada.",
};

export default function ContactPage() {
  return (
    <InfoPage title="Contact" intro="A question, a correction, or a story that still makes you laugh? I’d like to hear it.">
      <section>
        <h2>Email Regiane Nascimento</h2>
        <p>Write to <a href={contactHref} className="break-all">{contactEmail}</a>. The link opens your email app; you can also copy the address into the email service you normally use.</p>
        <p>This is a personal publication, so replies may take a little time.</p>
      </section>
      <section>
        <h2>Questions and corrections</h2>
        <p>If you’re writing about an article, please include its title or URL and the detail you want to discuss. Found a broken link or an outdated resource? Those reports are welcome too.</p>
      </section>
      <section>
        <h2>Tell me a real story</h2>
        <p>Share a lesson from a career transition, an interview surprise, a coding experiment, or a moment that deserves a sympathetic laugh. Please leave out confidential information and other people’s identifying details.</p>
        <p>Sending a story does not automatically give permission to publish your message or name. We’ll discuss permission before anything is shared publicly.</p>
      </section>
      <section>
        <h2>Privacy requests</h2>
        <p>For questions about personal information or a request concerning a message you sent, email the same address with “Privacy request” in the subject. Include enough context to locate the conversation, without sending sensitive documents.</p>
        <p>Read the <Link href="/privacy-policy/">Privacy Policy</Link> for details about email, hosting, cookies, and advertising.</p>
      </section>
    </InfoPage>
  );
}
