"use client";

import { useRef, useState } from "react";
import { ShieldCheck, Upload } from "lucide-react";

const formatBytes = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round(bytes / (1024 * 1024))} MB`;
};

export default function SpotlightDropzone({
  onFiles,
  fileCount,
  maxFiles = 100,
  maxFileSize = 50 * 1024 * 1024,
  disabled = false,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const openFilePicker = () => {
    if (!disabled) fileInputRef.current?.click();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (!disabled) onFiles(event.dataTransfer.files);
  };

  const updateSpotlight = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Drop images here or choose image files"
      aria-disabled={disabled}
      onClick={openFilePicker}
      onKeyDown={(event) => {
        if (!disabled && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          openFilePicker();
        }
      }}
      onPointerMove={updateSpotlight}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!disabled) setIsDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
      }}
      onDrop={handleDrop}
      className={`group relative cursor-pointer overflow-hidden rounded-[16px] border-2 border-dashed border-border p-8 text-center transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:p-12 ${
        isDragging ? "scale-[1.015] drop-zone-active" : "hover:border-primary/50 hover:bg-primary/5"
      } ${disabled ? "cursor-not-allowed opacity-60" : ""} motion-reduce:transition-none`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp,image/heic,image/heif,.heic,.heif"
        onClick={(event) => event.stopPropagation()}
        onChange={(event) => {
          if (event.target.files?.length) onFiles(event.target.files);
          event.target.value = "";
        }}
        className="hidden"
        aria-label="Choose PNG, JPEG, WebP, HEIC, or HEIF images"
        disabled={disabled}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(320px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(79,70,229,0.13), transparent 72%)",
        }}
      />
      <div className="relative z-10">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 sm:h-20 sm:w-20">
          <Upload className="h-8 w-8 text-primary sm:h-10 sm:w-10" aria-hidden="true" />
        </div>
        <h2 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl">
          {isDragging ? "Drop your images to add them" : "Drop images here or click to browse"}
        </h2>
        <p className="mb-5 text-muted">
          PNG, JPG, WebP, HEIC, or HEIF · Up to {formatBytes(maxFileSize)} each · {fileCount}/{maxFiles} selected
        </p>
        <p className="inline-flex items-center gap-2 rounded-full bg-success-bg px-4 py-2 text-sm text-success">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Your files stay local in your browser. They are never uploaded.
        </p>
      </div>
    </div>
  );
}
