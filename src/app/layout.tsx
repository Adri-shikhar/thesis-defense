import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEFENCE",
  description:
    "Simple and Fast Multilingual Detection of Indirect Prompt Injection in RAG Systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
