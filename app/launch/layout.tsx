import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore AI CodeSensei — Product and setup",
  description: "Explore Code Tutor, Knowledge Check, repository-grounded learning, and setup for the AI CodeSensei VS Code extension.",
  openGraph: {
    title: "Explore AI CodeSensei — Product and setup",
    description: "Generate a grounded repository guide, find a safe first contribution, and test your understanding with code-aware voice questions.",
    type: "website",
  },
};

export default function LaunchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
