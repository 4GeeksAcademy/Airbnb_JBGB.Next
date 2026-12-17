import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "Clonando la interfaz de Airbnb con Next.js y React",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans">{children}</body>
    </html>
  );
};

export default RootLayout;
