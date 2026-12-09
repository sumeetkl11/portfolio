"use client";

import { Printer } from "lucide-react";

export default function PrintResumeButton({
  label = "Print / Save PDF",
  pdfUrl,
}: {
  label?: string;
  pdfUrl?: string;
}) {
  const handlePrint = () => {
    if (!pdfUrl) {
      window.print();
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.src = pdfUrl;

    const cleanup = () => {
      setTimeout(() => iframe.remove(), 60_000);
    };

    iframe.onload = () => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        cleanup();
      } catch {
        iframe.remove();
        window.open(pdfUrl, "_blank", "noopener,noreferrer");
      }
    };

    document.body.appendChild(iframe);
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black text-xs md:text-sm font-semibold hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10 cursor-pointer"
    >
      <Printer className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}
