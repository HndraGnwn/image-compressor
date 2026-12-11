export const faqItems = [
  {
    question: "How does client-side bulk image compression work?",
    answer:
      "Images are compressed in your browser using the HTML Canvas API. HEIC and HEIF files are converted locally in the browser as well. Your images are not uploaded to our server; third-party ads may have separate data practices.",
  },
  {
    question: "Why should I convert my images to WebP?",
    answer:
      "WebP supports both lossy and lossless compression, as well as transparency. It can produce smaller files than JPG or PNG, but the savings depend on the image, output format, and quality setting.",
  },
  {
    question: "Is there a limit on how many images I can compress?",
    answer:
      "You can compress up to 100 images in a single batch, with a maximum file size of 50 MB per image. Processing happens on your device, so available browser memory can affect how many large images you can process comfortably.",
  },
  {
    question: "What image quality setting should I choose?",
    answer:
      "For JPG or WebP photos, 75% to 80% is a useful starting point for web use. The best setting depends on your image and needs; lower quality can reduce file size but may introduce visible artifacts. The quality setting does not affect lossless PNG output.",
  },
  {
    question: "Can I resize and compress images at the same time?",
    answer:
      "Yes. Use the Max Width selector to downscale large images while processing. Choose 1920px for full-width hero images, 1280px for standard content images, or 800px for thumbnails and product cards.",
  },
  {
    question: "Does it support iPhone HEIC and HEIF files?",
    answer:
      "Yes. You can select HEIC and HEIF photos, which are converted in your browser and can be saved as WebP, JPG, or PNG. The conversion does not require uploading your images to a cloud converter.",
  },
];
