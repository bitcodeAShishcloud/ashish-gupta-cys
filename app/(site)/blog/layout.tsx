import type { Metadata } from "next";

/*
 * /blog's page.tsx is a "use client" component without a metadata export, so
 * without this layout the blog index inherits the root layout's homepage
 * canonical + title/description and tells Google it duplicates "/". This
 * gives the blog index its own metadata identity and canonical.
 */
export const metadata: Metadata = {
  title: "Blog & Security Writeups",
  description:
    "Hands-on cyber security writeups: QLoRA fine-tuning, Wireshark traffic analysis, XSS prevention, freelance builds and lab notes from Ashish Gupta's portfolio.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog & Security Writeups | Ashish Gupta",
    description:
      "Hands-on cyber security writeups: fine-tuning, traffic analysis, XSS prevention and lab notes.",
    url: "/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
