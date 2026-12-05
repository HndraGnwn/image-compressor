"use client";

import { useEffect, useState } from "react";

const DEMO_ORIGINAL_SIZE = 1358;
const DEMO_COMPRESSED_SIZE = 792;

const formatBytes = (bytes) => {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
};

export default function ImageCompareSlider({
  originalSrc,
  originalSize,
  compressedBlob,
  compressedSize,
  comparisonLabel,
}) {
  const [position, setPosition] = useState(50);
  const [compressedPreviewUrl, setCompressedPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!compressedBlob) {
      setCompressedPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(compressedBlob);
    setCompressedPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [compressedBlob]);

  const isDemo = !originalSrc || !compressedBlob || !compressedPreviewUrl;
  const beforeSrc = isDemo ? "/compare-original.svg" : originalSrc;
  const afterSrc = isDemo ? "/compare-compressed.svg" : compressedPreviewUrl;
  const beforeSize = isDemo ? DEMO_ORIGINAL_SIZE : originalSize;
  const afterSize = isDemo ? DEMO_COMPRESSED_SIZE : compressedSize;

  return (
    <section className="mb-12 sm:mb-16">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Compare before and after</h2>
          <p className="mt-1 text-sm text-muted">
            {isDemo
              ? "Drag the divider to preview an example."
              : `Drag the divider to compare ${comparisonLabel ?? "this image"} with the original.`}
          </p>
        </div>
        {isDemo && <span className="rounded-full bg-muted/30 px-3 py-1 text-xs text-muted">Lightweight demo</span>}
      </div>

      <div
        className="relative isolate aspect-[16/9] w-full select-none overflow-hidden rounded-[16px] border border-border bg-card shadow-sm"
        onPointerDown={() => setIsDragging(true)}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* Static and blob previews need standard img elements. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterSrc}
          alt={isDemo ? "Compressed sample mountain landscape" : "Compressed image preview"}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            transition: isDragging ? "none" : "clip-path 180ms ease-out",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={isDemo ? "Original sample mountain landscape" : "Original image preview"}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full"
          style={{ transform: `translateX(${position}%)` }}
        >
          <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(15,23,42,0.45)]" />
          <div className="absolute left-0 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-lg">
            <span className="text-xs font-semibold">↔</span>
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label="Before and after image comparison"
          aria-valuetext={`${position}% of the original image visible`}
          onChange={(event) => setPosition(Number(event.target.value))}
          onClick={(event) => setPosition(Number(event.currentTarget.value))}
          onTouchMove={(event) => setPosition(Number(event.currentTarget.value))}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none opacity-0 touch-pan-y"
          style={{ margin: 0 }}
        />
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-slate-950/75 px-3 py-2 text-white backdrop-blur-sm">
          <span className="block text-xs font-semibold uppercase tracking-wide">Original</span>
          <span className="text-xs text-white/80">{formatBytes(beforeSize)}</span>
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-slate-950/75 px-3 py-2 text-right text-white backdrop-blur-sm">
          <span className="block text-xs font-semibold uppercase tracking-wide">Compressed</span>
          <span className="text-xs text-white/80">{formatBytes(afterSize)}</span>
        </div>
      </div>
    </section>
  );
}
