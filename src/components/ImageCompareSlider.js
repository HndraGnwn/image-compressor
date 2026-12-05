"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, MoveHorizontal, RotateCcw, ZoomIn } from "lucide-react";

const DEMO_ORIGINAL_SIZE = 1358;
const DEMO_COMPRESSED_SIZE = 792;

const formatBytes = (bytes) => {
  if (typeof bytes === "string") return bytes;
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
  const [zoomMode, setZoomMode] = useState("fit");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState(null);
  const containerRef = useRef(null);
  const dragModeRef = useRef(null);
  const lastPanPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setNaturalSize(null);
    if (!compressedBlob) {
      setCompressedPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(compressedBlob);
    setCompressedPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [compressedBlob]);

  useEffect(() => {
    setZoomMode("fit");
    setPan({ x: 0, y: 0 });
    setPosition(50);
    dragModeRef.current = null;
  }, [originalSrc, compressedBlob]);

  const isDemo = !originalSrc || !compressedBlob || !compressedPreviewUrl;
  const beforeSrc = isDemo ? "/compare-original.svg" : originalSrc;
  const afterSrc = isDemo ? "/compare-compressed.svg" : compressedPreviewUrl;
  const beforeSize = isDemo ? DEMO_ORIGINAL_SIZE : originalSize;
  const afterSize = isDemo ? DEMO_COMPRESSED_SIZE : compressedSize;
  const isActual = zoomMode === "actual";

  const updateSliderFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  const handlePointerDown = (event) => {
    if (
    event.target instanceof Element &&
    event.target.closest("[data-slider-control='true']")
    ) {
    return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);

    if (isActual && (event.shiftKey || event.button === 2)) {
    dragModeRef.current = "pan";
    lastPanPosRef.current = { x: event.clientX, y: event.clientY };
    return;
    }

    dragModeRef.current = "slider";
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (dragModeRef.current === "slider") {
    updateSliderFromClientX(event.clientX);
    return;
    }

    if (dragModeRef.current !== "pan" || !containerRef.current) return;

    const dx = event.clientX - lastPanPosRef.current.x;
    const dy = event.clientY - lastPanPosRef.current.y;
    lastPanPosRef.current = { x: event.clientX, y: event.clientY };

    const rect = containerRef.current.getBoundingClientRect();
    const imageWidth = naturalSize?.w ?? rect.width;
    const imageHeight = naturalSize?.h ?? rect.height;
    const maxPanX = Math.max(0, (imageWidth - rect.width) / 2);
    const maxPanY = Math.max(0, (imageHeight - rect.height) / 2);

    setPan((previous) => ({
    x: Math.max(-maxPanX, Math.min(maxPanX, previous.x + dx)),
    y: Math.max(-maxPanY, Math.min(maxPanY, previous.y + dy)),
    }));
  };

  const handlePointerUp = (event) => {
    if (
    dragModeRef.current &&
    event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
    event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragModeRef.current = null;
    setIsDragging(false);
  };

  const toggleZoom = (mode) => {
    setZoomMode(mode);
    setPan({ x: 0, y: 0 });
  };

  const handleSliderKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
    event.preventDefault();
    setPosition((previous) => Math.max(0, previous - 1));
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
    event.preventDefault();
    setPosition((previous) => Math.min(100, previous + 1));
    } else if (event.key === "Home") {
    event.preventDefault();
    setPosition(0);
    } else if (event.key === "End") {
    event.preventDefault();
    setPosition(100);
    }
  };

  const imageStyle = isActual
    ? {
      width: naturalSize?.w ? `${naturalSize.w}px` : "auto",
      height: naturalSize?.h ? `${naturalSize.h}px` : "auto",
      maxWidth: "none",
      maxHeight: "none",
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))`,
    }
    : {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      position: "absolute",
      inset: 0,
    };

  return (
    <section className="mb-12 space-y-2 sm:mb-16">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
        <div
          data-slider-control="true"
          className="inline-flex rounded-lg border border-border bg-muted/30 p-1"
          role="group"
          aria-label="Zoom level"
        >
          <button
            type="button"
            onClick={() => toggleZoom("fit")}
            aria-pressed={!isActual}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              !isActual
                ? "bg-primary text-white"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Fit
          </button>
          <button
            type="button"
            onClick={() => toggleZoom("actual")}
            aria-pressed={isActual}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              isActual
                ? "bg-primary text-white"
                : "text-muted hover:text-foreground"
            }`}
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            100% (1:1)
          </button>
        </div>
        </div>
      <div className="flex items-center gap-2 text-muted">
        {isActual && (pan.x !== 0 || pan.y !== 0) && (
          <button
            type="button"
            data-slider-control="true"
            onClick={() => setPan({ x: 0, y: 0 })}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/30 px-2 py-1 text-foreground transition-colors hover:bg-muted/50"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Center
          </button>
        )}
        <span className="hidden sm:inline">
          {isActual ? "Drag slider · Shift/right-drag to pan" : "Drag slider to compare"}
        </span>
        {isDemo && <span className="rounded-full bg-muted/30 px-2 py-1">Demo</span>}
      </div>
      </div>

      <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after image comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)}% of the original image visible`}
      onKeyDown={handleSliderKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onContextMenu={(event) => {
        if (isActual) event.preventDefault();
      }}
      className={`relative isolate aspect-[16/9] w-full select-none overflow-hidden rounded-[16px] border border-border bg-card shadow-sm touch-none ${
        isActual && dragModeRef.current === "pan" ? "cursor-grabbing" : "cursor-ew-resize"
      } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
      >
        {/* Static and blob previews need standard img elements. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterSrc}
          alt={isDemo ? "Compressed sample mountain landscape" : "Compressed image preview"}
        draggable={false}
        onLoad={(event) => {
          const image = event.currentTarget;
          if (image.naturalWidth && image.naturalHeight) {
            setNaturalSize({ w: image.naturalWidth, h: image.naturalHeight });
          }
        }}
        style={imageStyle}
        />
      <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-primary/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
        Compressed · {formatBytes(afterSize)}
      </span>
        <div
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            transition: isDragging ? "none" : "clip-path 180ms ease-out",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={isDemo ? "Original sample mountain landscape" : "Original image preview"}
            draggable={false}
            style={imageStyle}
          />
          <span className="absolute bottom-3 left-3 z-10 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
            Original · {formatBytes(beforeSize)}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(15,23,42,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-lg">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
