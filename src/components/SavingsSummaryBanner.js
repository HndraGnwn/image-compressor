"use client";

import { Archive, CheckCircle } from "lucide-react";

export default function SavingsSummaryBanner({
  originalBytes,
  compressedBytes,
  itemCount,
  onDownloadZip,
  isDownloading = false,
}) {
  const bytesSaved = Math.max(0, originalBytes - compressedBytes);
  const megabytesSaved = (bytesSaved / (1024 * 1024)).toFixed(2);
  const percentSaved =
    originalBytes > 0
      ? Math.max(0, Math.round(((originalBytes - compressedBytes) / originalBytes) * 100))
      : 0;

  return (
    <section
      aria-live="polite"
      className="mb-6 animate-slide-in rounded-[16px] border border-primary/20 bg-primary/5 p-5 shadow-sm motion-reduce:animate-none sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-primary/10 p-2 text-primary">
            <CheckCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Compression complete</h2>
            <p className="mt-1 text-sm text-muted">
              {itemCount} image{itemCount === 1 ? "" : "s"} processed
            </p>
            <div className="mt-4 flex flex-wrap gap-5">
              <div>
                <p className="text-2xl font-bold tabular-nums text-foreground">{megabytesSaved} MB</p>
                <p className="text-xs text-muted">total saved</p>
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums text-foreground">{percentSaved}%</p>
                <p className="text-xs text-muted">size reduction</p>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onDownloadZip}
          disabled={isDownloading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[12px] bg-primary px-5 py-3 font-semibold text-white transition-transform duration-150 hover:scale-[1.02] hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"
        >
          <Archive className="h-4 w-4" aria-hidden="true" />
          {isDownloading ? "Preparing ZIP…" : "Download ZIP"}
        </button>
      </div>
    </section>
  );
}
