
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maverick Seneris | Web Developer",
  description:
    "Personal portfolio of Maverick Seneris, a web developer focused on building thoughtful digital experiences.",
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
