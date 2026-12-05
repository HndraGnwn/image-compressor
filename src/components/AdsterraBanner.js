"use client";

import { useEffect, useRef } from "react";

let adQueue = Promise.resolve();

export default function AdsterraBanner({ adKey, width, height, scriptDomain }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let isUnmounted = false;
    const domain = scriptDomain
      .replace(/^https?:\/\//i, "")
      .replace(/\/+$/, "");

    adQueue = adQueue
      .then(
        () =>
          new Promise((resolve) => {
            if (!containerRef.current || isUnmounted) {
              resolve();
              return;
            }

            containerRef.current.innerHTML = "";
            window.atOptions = {
              key: adKey,
              format: "iframe",
              height: Number(height),
              width: Number(width),
              params: {},
            };

            const script = document.createElement("script");
            script.type = "text/javascript";
            script.src = `https://${domain}/${adKey}/invoke.js`;
            script.async = true;
            script.onload = () => window.setTimeout(resolve, 400);
            script.onerror = () => {
              console.error(`Failed to load Adsterra banner script: ${script.src}`);
              resolve();
            };
            containerRef.current.appendChild(script);
          })
      );
    adQueue = adQueue.catch((error) => {
      console.error("Failed to initialize an Adsterra banner.", error);
    });

    return () => {
      isUnmounted = true;
    };
  }, [adKey, height, scriptDomain, width]);

  return (
    <div
      className="mx-auto w-full max-w-full overflow-x-auto"
      style={{ maxWidth: `${width}px`, minHeight: `${height}px` }}
    >
      <p className="text-xs text-muted text-center mb-2 tracking-wide uppercase">
        Advertisement
      </p>
      <div
        ref={containerRef}
        className="mx-auto border border-border rounded-lg bg-card"
        style={{ minWidth: `${width}px`, minHeight: `${height}px` }}
      />
    </div>
  );
}
