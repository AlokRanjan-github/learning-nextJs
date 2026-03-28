import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";

const roboto = Roboto({
  weight: ["100", "300", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Travel Guide App",
  description: "Provides you with the best travelling guidance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.className} bg-black text-white`}
    >
      <body className="min-h-full flex flex-col">
        <Nav />
        <div className="mt-20">{children}</div>
      </body>
    </html>
  );
}
