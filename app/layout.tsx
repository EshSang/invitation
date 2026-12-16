import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"] });
const lato = Lato({ subsets: ["latin"], variable: "--font-body", weight: ["300", "400", "700"] });

export const metadata: Metadata = {
  title: "The Wedding of Aushalya & [Groom Name]",
  description: "With love and gratitude, Aushalya Sesmi and [Groom Name] invite you to celebrate their wedding.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${lato.variable}`}>{children}</body>
    </html>
  );
}
