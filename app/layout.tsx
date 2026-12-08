import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  authors: [{ name: "Regiane Nascimento" }],
  title: "When Schrödinger Meets Ada",
  description: "A cozy space to talk about all things tech: career transitions, code, tools, interviews, opportunities, and industry hype.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
