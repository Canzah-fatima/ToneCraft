import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToneCraft — Copy Studio",
  description:
    "Compile product briefs into platform-tailored marketing copy with tunable generation parameters.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
