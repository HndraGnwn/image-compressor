"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import {
  Image as LucideImage,
  X,
  Shield,
  Zap,
  Loader2,
  ChevronDown,
  Settings,
  FileText,
  Scale,
  Trash2,
  ExternalLink,
  Menu,
  Sun,
  Moon,
} from "lucide-react";
import JSZip from "jszip";
import AdsterraBanner from "../components/AdsterraBanner";
import { ConvertedGalleryWithSlider } from "../components/ConvertedGalleryWithSlider";
import ImageCompareSlider from "../components/ImageCompareSlider";
import SavingsSummaryBanner from "../components/SavingsSummaryBanner";
import SpotlightDropzone from "../components/SpotlightDropzone";

const MAX_FILES = 100;
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const FILES_PER_BATCH = 3;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const HEIC_TYPES = ["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"];

const isHeicFile = (file) =>
  HEIC_TYPES.includes(file.type.toLowerCase()) || /\.(heic|heif)$/i.test(file.name);

const formatBytes = (bytes) => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

const CompressorApp = () => {
  const [files, setFiles] = useState([]);
  const [quality, setQuality] = useState(80);
  const [outputFormat, setOutputFormat] = useState("webp");
  const [maxWidth, setMaxWidth] = useState("original");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedCount, setProcessedCount] = useState(0);
  const [processedFiles, setProcessedFiles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [theme, setTheme] = useState("light");
  const [previewUrls, setPreviewUrls] = useState(new Map());
  const [unpreviewableFiles, setUnpreviewableFiles] = useState(new Set());
  const previewUrlsRef = useRef(new Map());
  const heicBlobsRef = useRef(new Map());
  const heicPreviewRequestsRef = useRef(new Set());
  const heicPreviewReadyRef = useRef(new Set());

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  useEffect(() => {
    const previewUrls = previewUrlsRef.current;
    const heicBlobs = heicBlobsRef.current;
    const heicPreviewRequests = heicPreviewRequestsRef.current;
    const heicPreviewReady = heicPreviewReadyRef.current;
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.clear();
      heicBlobs.clear();
      heicPreviewRequests.clear();
      heicPreviewReady.clear();
    };
  }, []);

  const getHeicBlob = (file) => {
    let conversion = heicBlobsRef.current.get(file);
    if (!conversion) {
      conversion = import("heic2any")
        .then(({ default: convert }) =>
          convert({ blob: file, toType: "image/jpeg", quality: 0.92 })
        )
        .then((result) => {
          const blob = Array.isArray(result) ? result[0] : result;
          if (!(blob instanceof Blob)) {
            throw new Error("HEIC/HEIF conversion did not return an image.");
          }
          return blob;
        });
      heicBlobsRef.current.set(file, conversion);
      conversion.catch(() => {
        if (heicBlobsRef.current.get(file) === conversion) {
          heicBlobsRef.current.delete(file);
        }
      });
    }
    return conversion;
  };

  const replacePreviewWithBlob = (file, blob) => {
    if (!previewUrlsRef.current.has(file)) return;

    const previewUrl = URL.createObjectURL(blob);
    const previousUrl = previewUrlsRef.current.get(file);
    previewUrlsRef.current.set(file, previewUrl);
    if (previousUrl) URL.revokeObjectURL(previousUrl);

    heicPreviewReadyRef.current.add(file);
    setPreviewUrls((previous) => new Map(previous).set(file, previewUrl));
    setUnpreviewableFiles((previous) => {
      const next = new Set(previous);
      next.delete(file);
      return next;
    });
  };

  const handlePreviewError = (file) => {
    if (
      !isHeicFile(file) ||
      heicPreviewReadyRef.current.has(file) ||
      heicPreviewRequestsRef.current.has(file) ||
      unpreviewableFiles.has(file)
    ) {
      return;
    }

    heicPreviewRequestsRef.current.add(file);
    getHeicBlob(file)
      .then((blob) => replacePreviewWithBlob(file, blob))
      .catch((error) => {
        if (previewUrlsRef.current.has(file)) {
          console.error(`Failed to preview HEIC/HEIF image "${file.name}".`, error);
          setUnpreviewableFiles((previous) => new Set(previous).add(file));
        }
      })
      .finally(() => heicPreviewRequestsRef.current.delete(file));
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleFiles = useCallback((newFiles) => {
    const validFiles = Array.from(newFiles)
      .filter((file) => {
        if (!ALLOWED_TYPES.includes(file.type.toLowerCase()) && !isHeicFile(file)) {
          alert(`${file.name}: Unsupported format. Only PNG, JPG, WebP, HEIC, and HEIF are allowed.`);
          return false;
        }
        if (file.size > MAX_FILE_SIZE) {
          alert(`${file.name}: File too large. Max size is 50MB.`);
          return false;
        }
        return true;
      })
      .slice(0, MAX_FILES - files.length);

    if (validFiles.length > 0) {
      const nextPreviewUrls = new Map();
      validFiles.forEach((file) => {
        const previewUrl = URL.createObjectURL(file);
        previewUrlsRef.current.set(file, previewUrl);
        nextPreviewUrls.set(file, previewUrl);
      });
      setPreviewUrls((previous) => new Map([...previous, ...nextPreviewUrls]));
      setFiles((prev) => [...prev, ...validFiles]);
      setProcessedFiles([]);
      setSelectedId(null);
      setProcessedCount(0);
    }
    if (newFiles instanceof FileList && newFiles.length > MAX_FILES - files.length) {
      alert(`Only the first ${MAX_FILES} files can be selected.`);
    }
  }, [files.length]);

  const removeFile = (index) => {
    const file = files[index];
    const previewUrl = file && previewUrlsRef.current.get(file);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrlsRef.current.delete(file);
    }
    if (file) {
      heicBlobsRef.current.delete(file);
      heicPreviewReadyRef.current.delete(file);
      setPreviewUrls((previous) => {
        const next = new Map(previous);
        next.delete(file);
        return next;
      });
      setUnpreviewableFiles((previous) => {
        const next = new Set(previous);
        next.delete(file);
        return next;
      });
    }
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setProcessedFiles([]);
    setSelectedId(null);
    setProcessedCount(0);
  };

  const clearAll = () => {
    previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    previewUrlsRef.current.clear();
    heicBlobsRef.current.clear();
    heicPreviewReadyRef.current.clear();
    setPreviewUrls(new Map());
    setUnpreviewableFiles(new Set());
    setFiles([]);
    setProcessedFiles([]);
    setSelectedId(null);
    setProcessedCount(0);
  };

  const compressImage = async (file, options) => {
    const sourceBlob = isHeicFile(file) ? await getHeicBlob(file) : file;
    if (isHeicFile(file)) replacePreviewWithBlob(file, sourceBlob);

    return new Promise((resolve) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(sourceBlob);

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);

        const originalWidth = img.width;
        const originalHeight = img.height;
        let { width, height } = img;
        const maxW = options.maxWidth === "original" ? null : parseInt(options.maxWidth);

        if (maxW && width > maxW) {
          const ratio = maxW / width;
          width = maxW;
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        const mimeType = `image/${options.format === "jpg" ? "jpeg" : options.format}`;
        const qualityValue = options.quality / 100;

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(null);
              return;
            }
            resolve({
              originalFile: file,
              originalSize: file.size,
              compressedBlob: blob,
              compressedSize: blob.size,
              format: options.format,
              originalWidth,
              originalHeight,
              wasDownscaled: width < originalWidth || height < originalHeight,
              width,
              height,
              name: file.name.replace(/\.[^/.]+$/, "") + `.${options.format === "jpg" ? "jpg" : options.format}`,
            });
          },
          mimeType,
          qualityValue
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(null);
      };

      img.src = objectUrl;
    });
  };

  const processFiles = async () => {
    if (files.length === 0 || isProcessing) return;

    setIsProcessing(true);
    setProcessedFiles([]);
    setSelectedId(null);
    setProcessedCount(0);
    const options = {
      quality,
      format: outputFormat,
      maxWidth,
    };

    const results = [];
    let failedCount = 0;

    try {
      for (let start = 0; start < files.length; start += FILES_PER_BATCH) {
        const batch = files.slice(start, start + FILES_PER_BATCH);
        const batchResults = await Promise.allSettled(
          batch.map((file) => compressImage(file, options))
        );

        batchResults.forEach((result, index) => {
          if (result.status === "fulfilled" && result.value) {
            results.push(result.value);
          } else {
            failedCount += 1;
            if (result.status === "rejected") {
              console.error(`Failed to compress ${batch[index].name}.`, result.reason);
            }
          }
        });

        setProcessedCount(Math.min(start + batch.length, files.length));
        await new Promise((resolve) => window.setTimeout(resolve, 0));
      }

      const batchId = Date.now().toString(36);
      const convertedFiles = results.map((file, index) => ({
        ...file,
        id: `${batchId}-${index}`,
      }));
      setProcessedFiles(convertedFiles);
      setSelectedId(convertedFiles[0]?.id ?? null);
      if (convertedFiles.length > 0) {
        const savedBytes = convertedFiles.reduce(
          (total, file) => total + file.originalSize - file.compressedSize,
          0
        );
        window.gtag?.("event", "compress_images", {
          file_count: files.length,
          total_saved_kb: Math.round(savedBytes / 1024),
        });
      }
      if (convertedFiles.length === 0) {
        alert("The selected images could not be processed. Please try a different format.");
      } else if (failedCount > 0) {
        alert(`${failedCount} image${failedCount === 1 ? "" : "s"} could not be processed.`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadFile = (file) => {
    const url = URL.createObjectURL(file.compressedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const downloadAllAsZip = async () => {
    if (processedFiles.length === 0 || isDownloadingZip) return;

    setIsDownloadingZip(true);
    try {
      const zip = new JSZip();
      processedFiles.forEach((file) => {
        zip.file(file.name, file.compressedBlob);
      });

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `compressed-images-${Date.now()}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
    } finally {
      setIsDownloadingZip(false);
    }
  };

  const totalOriginalSize = processedFiles.reduce((sum, f) => sum + f.originalSize, 0);
  const totalCompressedSize = processedFiles.reduce((sum, f) => sum + f.compressedSize, 0);
  const convertedItems = useMemo(
    () =>
      processedFiles.map((file) => ({
        ...file,
        originalSrc: previewUrls.get(file.originalFile),
        originalSizeLabel: formatBytes(file.originalSize),
        compressedSizeLabel: formatBytes(file.compressedSize),
        savingsPercent:
          file.originalSize > 0
            ? Math.max(
                0,
                Math.round(
                  ((file.originalSize - file.compressedSize) / file.originalSize) * 100
                )
              )
            : 0,
      })),
    [processedFiles, previewUrls]
  );

  return (
    <div className="min-h-screen bg-background text-foreground antialiased" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Navigation Bar */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white">
                <LucideImage className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xl font-semibold tracking-tight">Compressor</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-bg text-success text-sm font-medium border border-success/20">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                Client-Side Compression • No Image Uploads
              </span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-muted/10 transition-colors"
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Sun className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Free Bulk Image Compressor &amp; WebP Converter
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
            Compress and convert images in your browser. Your images stay on your device; advertisements may be served by third parties.
          </p>
        </section>

        {/* Main Workspace Card */}
        <section className="mb-12 sm:mb-16">
          <div className="bg-card rounded-[16px] border border-border overflow-hidden shadow-sm">
            {/* Top Control Bar */}
            <div className="p-6 border-b border-border bg-muted/30 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Quality Slider */}
              <div>
                <label htmlFor="quality" className="block text-sm font-medium text-foreground mb-3 flex items-center justify-between">
                  <span>Quality</span>
                  <span className="tabular-nums text-primary font-semibold">{quality}%</span>
                </label>
                <input
                  type="range"
                  id="quality"
                  min="10"
                  max="100"
                  value={quality}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    setProcessedFiles([]);
                    setSelectedId(null);
                    setProcessedCount(0);
                  }}
                  className="w-full"
                  aria-label="Compression quality"
                />
                <p className="text-xs text-muted mt-2 text-center">Lower = smaller files, higher = better quality</p>
              </div>

              {/* Output Format */}
              <div>
                <label htmlFor="format" className="block text-sm font-medium text-foreground mb-3">Output Format</label>
                <select
                  id="format"
                  value={outputFormat}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setOutputFormat(e.target.value);
                    setProcessedFiles([]);
                    setSelectedId(null);
                    setProcessedCount(0);
                  }}
                  className="w-full px-4 py-3 bg-background border border-border rounded-[12px] text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                  aria-label="Output format"
                >
                  <option value="webp">WebP (Recommended)</option>
                  <option value="jpg">JPEG</option>
                  <option value="png">PNG</option>
                </select>
              </div>

              {/* Max Width */}
              <div>
                <label htmlFor="maxWidth" className="block text-sm font-medium text-foreground mb-3">Max Width</label>
                <select
                  id="maxWidth"
                  value={maxWidth}
                  disabled={isProcessing}
                  onChange={(e) => {
                    setMaxWidth(e.target.value);
                    setProcessedFiles([]);
                    setSelectedId(null);
                    setProcessedCount(0);
                  }}
                  className="w-full px-4 py-3 bg-background border border-border rounded-[12px] text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                  aria-label="Maximum width"
                >
                  <option value="original">Original</option>
                  <option value="1920">1920px</option>
                  <option value="1280">1280px</option>
                  <option value="800">800px</option>
                </select>
              </div>
            </div>

            {/* Drag-and-Drop Zone */}
            <div className="p-8 sm:p-12">
              <SpotlightDropzone
                onFiles={handleFiles}
                fileCount={files.length}
                maxFiles={MAX_FILES}
                maxFileSize={MAX_FILE_SIZE}
                disabled={isProcessing}
              />

              {/* Selected Files Preview */}
              {files.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-foreground">
                      {files.length} file{files.length !== 1 ? "s" : ""} selected
                    </h3>
                    <button
                      onClick={clearAll}
                      disabled={isProcessing}
                      className="text-sm text-muted hover:text-foreground transition-colors flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      Clear All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 max-h-48 overflow-y-auto scrollbar-hide">
                    {files.slice(0, 20).map((file, index) => (
                      <div key={index} className="relative group bg-background rounded-lg border border-border p-2">
                        <div className="aspect-square rounded-md bg-muted/30 flex items-center justify-center overflow-hidden mb-2">
                          {/* Blob URL previews require a standard img element. */}
                          {unpreviewableFiles.has(file) ? (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted">
                              <LucideImage className="h-7 w-7" aria-hidden="true" />
                              <span className="text-[10px]">Preview unavailable</span>
                            </div>
                          ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={previewUrls.get(file)}
                              alt={`Preview of ${file.name}`}
                              className="h-full w-full object-cover"
                              onError={() => handlePreviewError(file)}
                            />
                          )}
                        </div>
                        <p className="text-xs font-medium truncate" title={file.name}>{file.name}</p>
                        <p className="text-xs text-muted">{formatBytes(file.size)}</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(index);
                          }}
                          disabled={isProcessing}
                          className="absolute top-1 right-1 p-1 rounded text-muted hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="Remove file"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    {files.length > 20 && (
                      <div className="col-span-full text-center text-sm text-muted py-4">
                        +{files.length - 20} more files
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Process Button */}
              {files.length > 0 && !isProcessing && (
                <div className="mt-8 text-center">
                  <button
                    onClick={processFiles}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-semibold text-base rounded-[12px] hover:bg-primary-hover transition-colors focus:ring-2 focus:ring-primary/30 focus:ring-offset-2"
                  >
                    <Loader2 className="w-5 h-5" aria-hidden="true" />
                    Compress &amp; Convert {files.length} Image{files.length !== 1 ? "s" : ""}
                  </button>
                </div>
              )}

              {/* Processing Indicator */}
              {isProcessing && (
                <div className="mt-8 text-center">
                  <div className="inline-flex items-center gap-3 px-8 py-4 bg-primary/10 text-primary font-semibold text-base rounded-[12px]">
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    Processing images... {processedCount}/{files.length}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {processedFiles.length > 0 && (
          <SavingsSummaryBanner
            originalBytes={totalOriginalSize}
            compressedBytes={totalCompressedSize}
            itemCount={processedFiles.length}
            onDownloadZip={downloadAllAsZip}
            isDownloading={isDownloadingZip}
          />
        )}

        {files.length === 0 ? (
          <ImageCompareSlider />
        ) : (
          processedFiles.length > 0 && (
            <ConvertedGalleryWithSlider
              items={convertedItems}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onDownload={downloadFile}
            />
          )
        )}

        {/* Ad containers are separated from the upload and summary interactions. */}
        <section className="mb-12 sm:mb-16">
          <AdsterraBanner
            adKey="80c9698715e5fefe9ff41009bb2f09b1"
            width={728}
            height={90}
            scriptDomain="bauval.org/22"
          />
        </section>
        {processedFiles.length > 0 && (
          <section className="mb-12 sm:mb-16">
            <AdsterraBanner
              adKey="4f5535217423216172b3ea1f3da2ee8c"
              width={300}
              height={250}
              scriptDomain="bauval.org/22"
            />
          </section>
        )}

        {/* Trust & SEO FAQ Section */}
        <section className="mb-12 sm:mb-16">
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-16">
            {[
              {
                icon: Shield,
                title: "Private Image Processing",
                description: "Images are compressed in your browser and aren't uploaded to our servers. Ads are served by a third party that may process data under its own privacy policy.",
              },
              {
                icon: Scale,
                title: "Unlimited Batch Processing",
                description: "Compress hundreds of images at once with no file count or size restrictions.",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Powered by native browser APIs for instant compression and conversion.",
              },
            ].map((feature, index) => (
              <div key={index} className="bg-card rounded-[16px] border border-border p-6 text-center">
                <div className="mx-auto w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="bg-card rounded-[16px] border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
            </div>
            <div className="divide-y divide-border">
              {[
                {
                  question: "How does client-side compression work?",
                  answer: "Compression happens directly in your browser using the HTML5 Canvas API. Your images aren't uploaded to our servers. Advertisements are provided by a third party and may have separate data practices.",
                },
                {
                  question: "Why should I convert to WebP?",
                  answer: "WebP is a modern image format that provides superior compression compared to JPEG and PNG. It typically reduces file sizes by 25-35% compared to JPEG at equivalent quality, and supports transparency like PNG. All modern browsers fully support WebP.",
                },
                {
                  question: "Is there a limit on how many images I can compress?",
                  answer: "No practical limits. You can process hundreds of images in a single batch. The only constraints are your browser's available memory and the 50MB per-file limit for the initial upload to the browser.",
                },
                {
                  question: "What quality setting should I use?",
                  answer: "80% (the default) is a great balance for most photos. For web use, 70-80% is usually indistinguishable from original. For archival or print, use 90%+. Lower values (50-60%) work well for thumbnails and background images.",
                },
                {
                  question: "Can I resize images during compression?",
                  answer: "Yes! Use the Max Width selector to automatically downscale large images. This is perfect for preparing images for web use — 1920px for full-width hero images, 1280px for content images, 800px for thumbnails.",
                },
                {
                  question: "Does this work offline?",
                  answer: "Offline use isn't guaranteed. Image processing happens in your browser, but loading the page and advertisements may require an internet connection.",
                },
              ].map((faq, index) => (
                <details key={index} className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 focus:ring-offset-card">
                    <h3 className="font-medium text-foreground pr-8">{faq.question}</h3>
                    <ChevronDown className="w-5 h-5 text-muted transition-transform duration-200 flex-shrink-0 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="px-6 pb-6 text-muted leading-relaxed animate-in fade-in-80 duration-200">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
            <p>© {new Date().getFullYear()} Compressor. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button className="hover:text-foreground transition-colors flex items-center gap-1.5">
                Privacy Policy
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button className="hover:text-foreground transition-colors flex items-center gap-1.5">
                Terms of Use
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CompressorApp;