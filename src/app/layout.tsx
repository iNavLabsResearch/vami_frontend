import type { Metadata } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import { AuthProvider } from "@/context/auth-context";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VAMI · Financial Integrity Suite for Fuel Pumps",
  description:
    "Milli-AI powered platform for gas station owners to control fuel shrinkage, cash reconciliation and multi-branch operations with a Zero-Leakage policy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
        <Toaster position="top-right" theme="light" richColors closeButton />
      </body>
    </html>
  );
}
