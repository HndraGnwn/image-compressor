"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import ImageCompareSlider from "./ImageCompareSlider";

export function ConvertedGalleryItem({
  item,
  thumbnailUrl,
  isSelected,
  onSelect,
  onDownload,
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-xl border bg-card transition-[border-color,box-shadow,transform] duration-150 ${
        isSelected
          ? "border-primary ring-2 ring-primary/25 shadow-sm"
          : "border-border hover:-translate-y-0.5 hover:border-primary/40"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        aria-pressed={isSelected}
        aria-label={`Compare ${item.name}`}
        className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
      >
        <div className="relative aspect-square overflow-hidden bg-muted/30">
          {/* Blob URL previews require a standard img element. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbnailUrl}
            alt={`Converted preview of ${item.name}`}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-2 top-2 rounded-full bg-success-bg px-2 py-1 text-xs font-semibold tabular-nums text-success shadow-sm">
            -{item.savingsPercent}%
          </span>
        </div>
        <div className="p-3">
          <p className="truncate text-sm font-medium text-foreground" title={item.name}>
            {item.name}
          </p>
          <p className="mt-1 truncate text-xs text-muted">
            {item.originalSizeLabel} → {item.compressedSizeLabel}
          </p>
        </div>
      </button>
      <div className="border-t border-border px-3 py-2">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDownload(item);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label={`Download ${item.name}`}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download
        </button>
      </div>
    </article>
  );
}

export function ConvertedGalleryWithSlider({
  items,
  selectedId,
  onSelect,
  onDownload,
}) {
  const [thumbnailUrls, setThumbnailUrls] = useState(new Map());
  const sliderSectionRef = useRef(null);

  useEffect(() => {
    const urls = new Map(
      items.map((item) => [item.id, URL.createObjectURL(item.compressedBlob)])
    );
    setThumbnailUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, [items]);

  const activeItem = items.find((item) => item.id === selectedId) ?? items[0];
  if (!activeItem) return null;

  const handleCardSelect = (id) => {
    onSelect(id);

    if (window.innerWidth < 640) {
      window.requestAnimationFrame(() => {
        sliderSectionRef.current?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <section className="mb-12 sm:mb-16 animate-slide-in">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-foreground">Converted images</h2>
        <p className="mt-1 text-sm text-muted">
          Select an image to compare it with the original.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {items.map((item) => (
          <ConvertedGalleryItem
            key={item.id}
            item={item}
            thumbnailUrl={thumbnailUrls.get(item.id)}
            isSelected={item.id === selectedId}
            onSelect={handleCardSelect}
            onDownload={onDownload}
          />
        ))}
      </div>

      <div
        ref={sliderSectionRef}
        className="mt-8 scroll-mt-20 rounded-xl border border-border bg-card p-4 sm:scroll-mt-4 sm:p-5"
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{activeItem.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {activeItem.width} × {activeItem.height}
              {" · "}
              {activeItem.wasDownscaled
                ? `Downscaled from ${activeItem.originalWidth} × ${activeItem.originalHeight}`
                : "Original dimensions"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDownload(activeItem)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download this image
          </button>
        </div>
        <ImageCompareSlider
          key={activeItem.id}
          originalSrc={activeItem.originalSrc}
          originalSize={activeItem.originalSize}
          compressedBlob={activeItem.compressedBlob}
          compressedSize={activeItem.compressedSize}
          comparisonLabel={activeItem.name}
        />
      </div>
    </section>
  );
}
