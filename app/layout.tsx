import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saifullah Akbar | Freelance Coder",
  description:
    "Portofolio Saifullah Akbar, freelance coder. Diskusikan kebutuhan website atau aplikasi melalui WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
