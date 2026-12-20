import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { FloatingSaweriaButton } from "../components/FloatingSaweriaButton";
import { faqItems } from "./faq-data";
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
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Bulk Image Compressor and WebP Converter",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Bulk Image Compressor & WebP Converter — 100% Private",
    description:
      "Compress PNG, JPG, and WebP images for free in your browser. Convert and resize images without uploading them to our servers.",
    images: [
      {
        url: "/og-image.jpeg",
        alt: "Bulk Image Compressor and WebP Converter",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "5t1DteRNAqRH2_pB_moW_AGBSidO_ruwvD_B-xpisdI",
  },
  other: {
    "google-adsense-account": "ca-pub-8934641030721987",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://bulkimage-compressor.vercel.app/#app",
    name: "Bulk Image Compressor & WebP Converter",
    url: "https://bulkimage-compressor.vercel.app",
    inLanguage: "en-US",
    description:
      "A free browser-based bulk image compressor and converter for JPG, PNG, HEIC, HEIF, and WebP. Compress, convert, and resize images locally in your browser without uploading them to our server.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires a modern web browser",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "Bulk image compression up to 100 files",
      "Private client-side processing without image uploads to our server",
      "Convert JPG, PNG, HEIC, HEIF, and WebP images to WebP, JPG, or PNG",
      "Adjustable quality for lossy output formats and lossless PNG output",
      "Interactive before-and-after image comparison slider",
      "Bulk download as a ZIP archive",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://bulkimage-compressor.vercel.app/#faq",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  },
];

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
        <Script
          id="google-adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8934641030721987"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <FloatingSaweriaButton />
      </body>
    </html>
  );
}