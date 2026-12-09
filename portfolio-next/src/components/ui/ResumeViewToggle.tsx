"use client";

import { useState } from "react";
import { FileText, Eye } from "lucide-react";

interface ResumeViewToggleProps {
  hasPdf: boolean;
  pdfSlot: React.ReactNode;
  atsSlot: React.ReactNode;
}

export default function ResumeViewToggle({
  hasPdf,
  pdfSlot,
  atsSlot,
}: ResumeViewToggleProps) {
  const [view, setView] = useState<"ats" | "pdf">("ats");

  if (!hasPdf) {
    return <>{atsSlot}</>;
  }

  return (
    <div className="flex-1 flex flex-col gap-4">
      <div className="flex items-center justify-between print:hidden">
        <div className="inline-flex items-center rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
          <button
            type="button"
            onClick={() => setView("ats")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              view === "ats"
                ? "bg-white text-black font-semibold shadow"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Quick Overview (ATS)</span>
          </button>
          <button
            type="button"
            onClick={() => setView("pdf")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              view === "pdf"
                ? "bg-white text-black font-semibold shadow"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>PDF Document</span>
          </button>
        </div>
      </div>

      {view === "pdf" ? pdfSlot : atsSlot}
    </div>
  );
}
