import type { Metadata } from "next";
import { Labrada, Lexend } from "next/font/google";
import "./globals.css";

const labrada = Labrada({
  variable: "--font-labrada",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hoàng Thị Thế — Fate & Destiny",
  description:
    "Phim tài liệu nghệ thuật về cuộc đời Hoàng Thị Thế, con gái của lãnh tụ khởi nghĩa Yên Thế Hoàng Hoa Thám.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${labrada.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="grain min-h-full bg-ink text-cream">{children}</body>
    </html>
  );
}
