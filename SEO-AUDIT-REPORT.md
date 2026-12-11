# Technical SEO Audit Report

**Audited:** App Router layout, home page, all components, public assets, sitemap, robots, Next.js configuration, and production build HTML.

**Overall:** **6.5/10**

The project has strong baseline metadata and correct SSG output, but social discovery, FAQ schema, indexing controls for supporting pages, and third-party script performance need work.

---

## Scorecard / Checklist

### 1. Metadata and head tags

| Status | Finding | Location |
|---|---|---|
| ✅ | Descriptive title present | [src/app/layout.js](./src/app/layout.js:18) |
| ✅ | Meta description present | [src/app/layout.js](./src/app/layout.js:19) |
| ⚠️ | Keywords are present but HEIC and private browser terms are missing | [src/app/layout.js](./src/app/layout.js:21) |
| ✅ | Canonical resolves to the production URL | [src/app/layout.js](./src/app/layout.js:28) |
| ✅ | Robots metadata allows indexing and following | [src/app/layout.js](./src/app/layout.js:46) |
| ✅ | Google Search Console verification is configured | [src/app/layout.js](./src/app/layout.js:49) |
| ❌ | No `og:image` for social previews | [src/app/layout.js](./src/app/layout.js:31) |
| ❌ | No Twitter image | [src/app/layout.js](./src/app/layout.js:40) |
| ✅ | OG title, description, URL, site name, locale, and type exist | [src/app/layout.js](./src/app/layout.js:31) |
| ✅ | Twitter summary card metadata exists | [src/app/layout.js](./src/app/layout.js:40) |
| ⚠️ | Title and description could naturally include HEIC/HEIF terms | [src/app/layout.js](./src/app/layout.js:18) |

### 2. Semantic HTML and heading hierarchy

| Status | Finding | Location |
|---|---|---|
| ✅ | Exactly one H1 exists and it is keyword-rich | [src/app/page.js](./src/app/page.js:452) |
| ✅ | Header, main, sections, and footer are used | [src/app/page.js](./src/app/page.js:418), [src/app/page.js](./src/app/page.js:449), [src/app/page.js](./src/app/page.js:754) |
| ⚠️ | No `<nav>` element is present | [src/app/page.js](./src/app/page.js:418) |
| ⚠️ | The dropzone creates an H2, but the page would benefit from a more descriptive section heading | [src/components/SpotlightDropzone.js](./src/components/SpotlightDropzone.js:95) |
| ⚠️ | Feature cards use H3 headings without a preceding H2 | [src/app/page.js](./src/app/page.js:676), [src/app/page.js](./src/app/page.js:700) |
| ✅ | FAQ questions use H3 beneath an H2 | [src/app/page.js](./src/app/page.js:709), [src/app/page.js](./src/app/page.js:740) |
| ✅ | Most meaningful user interface icons have `aria-hidden` or labels | [src/app/page.js](./src/app/page.js:430), [src/app/page.js](./src/app/page.js:436) |
| ✅ | Gallery and comparison images have descriptive alt text | [src/components/ConvertedGalleryWithSlider.js](./src/components/ConvertedGalleryWithSlider.js:32), [src/components/ImageCompareSlider.js](./src/components/ImageCompareSlider.js:244) |
| ✅ | Logo is described by alt text | [src/app/page.js](./src/app/page.js:421) |
| ⚠️ | SVG logo assets do not contain their own title or description; the existing `<Image alt>` remains adequate | [public/onlight_logo.svg](./public/onlight_logo.svg), [public/ondark_logo.svg](./public/ondark_logo.svg) |
| ❌ | Privacy and Terms are buttons rather than crawlable links | [src/app/page.js](./src/app/page.js:759) |

### 3. Crawlability and indexing

| Status | Finding | Location |
|---|---|---|
| ✅ | Home page is statically prerendered with Next.js SSG | [next.config.mjs](./next.config.mjs:1) |
| ✅ | Hero copy and FAQ content exist in the initial HTML | [src/app/page.js](./src/app/page.js:452), [src/app/page.js](./src/app/page.js:709) |
| ✅ | Initial HTML contains critical metadata and JSON-LD | [src/app/layout.js](./src/app/layout.js:16) |
| ✅ | `robots.txt` allows crawlers and references the sitemap | [src/app/robots.js](./src/app/robots.js:3) |
| ✅ | `sitemap.xml` exists and points to the production origin | [src/app/sitemap.js](./src/app/sitemap.js:3) |
| ⚠️ | Sitemap only contains the one valid current route | [src/app/sitemap.js](./src/app/sitemap.js:3) |
| ⚠️ | Sitemap `lastModified` changes on every build due to `new Date()` | [src/app/sitemap.js](./src/app/sitemap.js:8) |
| ❌ | No privacy or terms routes exist | [src/app](./src/app) |
| ✅ | A valid Google verification file is present | [public/googled36a7a73790ef4de.html](./public/googled36a7a73790ef4de.html) |
| ⚠️ | Third-party ad iframes appear after client initialization and are outside the core content | [src/components/AdsterraBanner.js](./src/components/AdsterraBanner.js:7) |

### 4. Structured data

| Status | Finding | Location |
|---|---|---|
| ✅ | Valid WebApplication JSON-LD is present | [src/app/layout.js](./src/app/layout.js:51) |
| ⚠️ | Schema is not an `@graph` with explicit organization/provider metadata | [src/app/layout.js](./src/app/layout.js:51) |
| ❌ | FAQPage structured data does not match the visible FAQ | [src/app/layout.js](./src/app/layout.js:51), [src/app/page.js](./src/app/page.js:709) |
| ⚠️ | The copy says the app processes hundreds of images, while code imposes a 100-file limit | [src/app/page.js](./src/app/page.js:688), [src/app/page.js](./src/app/page.js:26) |

### 5. Performance and Core Web Vitals

| Status | Finding | Location |
|---|---|---|
| ⚠️ | `JSZip` is statically imported even when ZIP download is not used | [src/app/page.js](./src/app/page.js:21) |
| ⚠️ | HEIC conversion is dynamically imported, which is the preferred pattern | [src/app/page.js](./src/app/page.js:86) |
| ⚠️ | Adsterra scripts are loaded after hydration and can compete with INP/LCP | [src/components/AdsterraBanner.js](./src/components/AdsterraBanner.js:34) |
| ✅ | Geist and Geist Mono use Next.js font optimization | [src/app/layout.js](./src/app/layout.js:5) |
| ✅ | Logo and demo comparison assets use fixed or near-fixed dimensions | [src/app/page.js](./src/app/page.js:421), [src/components/ImageCompareSlider.js](./src/components/ImageCompareSlider.js:165) |
| ✅ | Ad containers reserve explicit width and height | [src/components/AdsterraBanner.js](./src/components/AdsterraBanner.js:61) |
| ⚠️ | Theme changes after hydration and can cause a logo source swap | [src/app/page.js](./src/app/page.js:63) |
| ⚠️ | GTM plus Google Analytics plus Adsterra increase third-party execution weight | [src/app/layout.js](./src/app/layout.js:75), [src/components/AdsterraBanner.js](./src/components/AdsterraBanner.js:34) |
| ✅ | Production build completes successfully and all routes return 200 | [package.json](./package.json:7) |

### 6. Keyword and content alignment

| Status | Finding | Location |
|---|---|---|
| ✅ | “Bulk Image Compressor & WebP Converter” is prominent in title and H1 | [src/app/layout.js](./src/app/layout.js:18), [src/app/page.js](./src/app/page.js:452) |
| ✅ | Client-side and privacy benefits are repeated naturally | [src/app/page.js](./src/app/page.js:455), [src/app/page.js](./src/app/page.js:682) |
| ✅ | JPG, PNG, and WebP conversion terms are covered | [src/app/page.js](./src/app/page.js:455) |
| ⚠️ | HEIC/HEIF support is visible in the dropzone but missing in the title and meta description | [src/components/SpotlightDropzone.js](./src/components/SpotlightDropzone.js:99), [src/app/layout.js](./src/app/layout.js:18) |
| ⚠️ | “Compress images without losing quality” is not explicitly positioned as a search topic | [src/app/page.js](./src/app/page.js:452) |
| ✅ | FAQ topics support long-tail intent | [src/app/page.js](./src/app/page.js:709) |

---

## Prioritized fixes

### High impact

1. **Add a 1200×630 social image.** This is currently missing across LinkedIn, X, and Threads.
2. **Add FAQPage JSON-LD.** This creates structured markup matching real on-page content.
3. **Strengthen HEIC/HEIF and private-browser keyword coverage.**
4. **Add real privacy and terms pages and crawlable links.**
5. **Remove or lazy-load the upfront JSZip dependency.**

### Medium impact

1. Add a semantic H2 for feature highlights.
2. Correct or soften “hundreds” and “unlimited” copy because the interface is capped at 100 files.
3. Stabilize the sitemap `lastModified` value.
4. Consider limiting third-party advertising scripts to the least intrusive placement that preserves revenue.
5. Add a `nav` if future routes or internal navigation are added.

### Low impact

1. Add SVG `<title>` elements.
2. Remove third-party verification if no longer used.
3. Adjust the Next.js package for the Turbopack workspace-root warning.

---

## Exact copy-paste changes

### 1. Replace metadata and structured data in [src/app/layout.js](./src/app/layout.js:16)

Create `public/og-image.png` at **1200×630** before deploying this metadata.

```js
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { FloatingSaweriaButton } from "../components/FloatingSaweriaButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://bulkimage-compressor.vercel.app";
const siteName = "Bulk Image Compressor";
const defaultTitle =
  "Free Bulk Image Compressor & WebP Converter — Private";
const defaultDescription =
  "Compress JPG, PNG, HEIC, HEIF, and WebP images online for free. Convert and resize images locally in your browser without uploading them to a server.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: defaultTitle,
  description: defaultDescription,
  keywords: [
    "bulk image compressor",
    "compress images online free",
    "client-side image compression",
    "private browser image optimizer",
    "WebP converter",
    "PNG to WebP",
    "JPG to WebP",
    "HEIC to WebP",
    "HEIF to WebP",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bulk Image Compressor and WebP Converter",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.png",
        alt: "Bulk Image Compressor and WebP Converter",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "5t1DteRNAqRH2_pB_moW_AGBSidO_ruwvD_B-xpisdI",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${siteUrl}/#app`,
    name: "Bulk Image Compressor & WebP Converter",
    url: siteUrl,
    inLanguage: "en-US",
    description:
      "A free browser-based image compressor and converter for JPG, PNG, HEIC, HEIF, and WebP. Compress, convert, and resize images locally without uploading them to a server.",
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
      "Bulk image compression",
      "JPG, PNG, HEIC, HEIF, and WebP support",
      "WebP, JPEG, and PNG output",
      "Image resizing",
      "Browser-only image processing",
      "Individual downloads and ZIP downloads",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "How does client-side compression work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compression happens directly in your browser using the HTML5 Canvas API. Your images aren't uploaded to our servers. Advertisements are provided by a third party and may have separate data practices.",
        },
      },
      {
        "@type": "Question",
        name: "Why should I convert to WebP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WebP is a modern image format that provides superior compression compared to JPEG and PNG. It typically reduces file sizes by 25-35% compared to JPEG at equivalent quality, and supports transparency like PNG. All modern browsers fully support WebP.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a limit on how many images I can compress?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can process up to 100 images in a single batch. The only constraints are your browser's available memory and the 50MB per-file limit.",
        },
      },
      {
        "@type": "Question",
        name: "What quality setting should I use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "80% is a great balance for most photos. For web use, 70-80% is usually sufficient. For archival or print use, use 90% or higher. Lower values work well for thumbnails and background images.",
        },
      },
      {
        "@type": "Question",
        name: "Can I resize images during compression?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use the Max Width selector to downscale large images. Choose 1920px for full-width hero images, 1280px for content images, or 800px for thumbnails.",
        },
      },
      {
        "@type": "Question",
        name: "Does this work offline?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Offline use isn't guaranteed. Image processing happens in your browser, but loading the page and advertisements may require an internet connection.",
        },
      },
    ],
  },
];
```

Update the existing JSON-LD script:

```jsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
  }}
/>
```

### 2. Replace [src/app/sitemap.js](./src/app/sitemap.js:3)

```js
const siteUrl = "https://bulkimage-compressor.vercel.app";

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
```

### 3. Replace [src/app/robots.js](./src/app/robots.js:3)

```js
const siteUrl = "https://bulkimage-compressor.vercel.app";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
```

### 4. Correct visible copy and FAQ claims

Replace [src/app/page.js](./src/app/page.js:455):

```jsx
<p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
  Compress JPG, PNG, HEIC, HEIF, and WebP images in your browser.
  Convert files to WebP or JPG, resize large images, and keep your images
  private while optimizing them for the web.
</p>
```

Replace the conflicting feature copy in [src/app/page.js](./src/app/page.js:688):

```jsx
{
  icon: Scale,
  title: "Large Batch Processing",
  description:
    "Compress up to 100 images at once, with a 50 MB limit per file.",
},
```

Replace the FAQ answer in [src/app/page.js](./src/app/page.js:721):

```jsx
{
  question: "Is there a limit on how many images I can compress?",
  answer:
    "You can process up to 100 images in a single batch. The only constraints are your browser's available memory and the 50MB per-file limit.",
},
```

### 5. Lazy-load JSZip

Replace the static import in [src/app/page.js](./src/app/page.js:21):

```js
// Remove:
// import JSZip from "jszip";
```

Inside the ZIP-download handler at [src/app/page.js](./src/app/page.js:376), dynamically load it:

```js
const { default: JSZip } = await import("jszip");

const zip = new JSZip();
```

This prevents the ZIP library from entering the initial application bundle.

### 6. Replace footer buttons with real links

In [src/app/page.js](./src/app/page.js:759):

```jsx
<div className="flex items-center gap-6">
  <a
    href="/privacy-policy"
    className="hover:text-foreground transition-colors flex items-center gap-1.5"
  >
    Privacy Policy
    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
  </a>
  <a
    href="/terms"
    className="hover:text-foreground transition-colors flex items-center gap-1.5"
  >
    Terms of Use
    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
  </a>
</div>
```

Those routes need dedicated App Router pages and should be added to the sitemap.

---

## Validation performed

- `npm run build`: passed.
- `/`: HTTP 200.
- `/robots.txt`: HTTP 200.
- `/sitemap.xml`: HTTP 200.
- Production-build HTML contains the H1, hero copy, FAQ content, metadata, and JSON-LD.
- Live browser DOM contains the H1 and all visible FAQ headings.
- No source files were modified during this audit.
