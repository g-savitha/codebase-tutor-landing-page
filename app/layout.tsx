import type { Metadata } from "next";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI CodeSensei — Build the mental model. Prove it.",
  description:
    "An AI-powered VS Code tutor that helps developers understand unfamiliar codebases through repository-grounded guidance and active recall.",
  openGraph: {
    title: "AI CodeSensei — Build the mental model. Prove it.",
    description:
      "Turn an unfamiliar repository into a guided learning experience, then test your understanding against the source.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "AI CodeSensei — Build the mental model. Prove it.",
    description:
      "Repository-grounded guidance and voice-driven active recall inside VS Code.",
  },
  icons: { icon: "/product-icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
