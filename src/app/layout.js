import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Free Bulk Image Compressor & WebP Converter | Compressor",
  description: "Compress and convert images instantly in your browser. 100% client-side, private, no limits. Supports PNG, JPG, WebP with batch ZIP download.",
  openGraph: {
    title: "Free Bulk Image Compressor & WebP Converter",
    description: "Compress and convert images instantly in your browser. Zero server uploads, complete privacy.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}