import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "About | When Schrödinger Meets Ada",
  description: "Regiane Nascimento is a backend software engineer with a background in physics. She writes about software development, job hunting, and interview preparation.",
};

export default function AboutPage() {
  return (
    <InfoPage title="About" intro="I’m Regiane Nascimento, a backend software engineer with several years of experience and a background in physics.">
      <section>
        <h2>Why I started this blog</h2>
        <p>I started When Schrödinger Meets Ada to write about what I’m studying and the job-hunting process.</p>
      </section>
      <section>
        <h2>What I write about</h2>
        <p>I write about job hunting and preparing for technical interviews, including coding practice, data structures and algorithms, and system design. I’m also interested in trying AI tools and sharing what I find useful.</p>
        <p>Some posts are study notes. Others are about the experience of looking for work in tech. I’ll also share learning resources and opportunities, with links so you can check the details for yourself.</p>
      </section>
      <section>
        <h2>About the website</h2>
        <p>I’m building this site with Next.js, React, TypeScript, and Tailwind CSS. It’s hosted on GitHub Pages, and the articles are written in Markdown. That lets me publish a post without making a new React page each time.</p>
        <p>I’m using the project to practice web development as I add content and make changes to the site.</p>
      </section>
      <section>
        <h2>Get in touch</h2>
        <p>If you have a question, notice a mistake, or want to share an experience of your own, you can <Link href="/contact/">email me</Link>.</p>
      </section>
    </InfoPage>
  );
}
