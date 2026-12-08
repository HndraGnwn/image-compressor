import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { FloatingSaweriaButton } from "../components/FloatingSaweriaButton";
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
  metadataBase: new URL("https://bulkimage-compressor.vercel.app"),
  title: "Free Bulk Image Compressor & WebP Converter — 100% Private",
  description:
    "Compress PNG, JPG, and WebP images online for free. Convert images to WebP and resize them in your browser—your images aren't uploaded to our servers.",
  keywords: [
    "bulk image compressor",
    "compress images online free",
    "webp converter",
    "png to webp",
    "jpg compressor",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Free Bulk Image Compressor & WebP Converter — 100% Private",
    description:
      "Compress PNG, JPG, and WebP images for free in your browser. Convert and resize images without uploading them to our servers.",
    url: "/",
    siteName: "Bulk Image Compressor",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Bulk Image Compressor & WebP Converter — 100% Private",
    description:
      "Compress PNG, JPG, and WebP images for free in your browser. Convert and resize images without uploading them to our servers.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "5t1DteRNAqRH2_pB_moW_AGBSidO_ruwvD_B-xpisdI",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Free Bulk Image Compressor & WebP Converter",
  url: "https://bulkimage-compressor.vercel.app",
  description:
    "A free browser-based bulk image compressor and WebP converter. Compress, convert, and resize images without uploading them to a server.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web browser",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="google-tag-initializer" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PM8SW7KB"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <FloatingSaweriaButton />
      </body>
    </html>
  );
}