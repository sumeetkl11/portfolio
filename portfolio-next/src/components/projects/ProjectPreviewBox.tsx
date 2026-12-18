"use client";

import { useState } from "react";
import { Project } from "@/types";
import {
  ExternalLink,
  Monitor,
  Smartphone,
  Terminal,
  ShieldAlert,
  RefreshCw,
  Code2,
} from "lucide-react";

interface ProjectPreviewBoxProps {
  project: Project;
}

export default function ProjectPreviewBox({ project }: ProjectPreviewBoxProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [isLoaded, setIsLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const canEmbedIframe = Boolean(project.liveUrl && project.iframeAllowed);
  const displayUrl = project.liveUrl || project.repoUrl || "https://github.com/sumeetkl11";

  return (
    <section
      aria-label={`${project.title} live interface preview`}
      className="rounded-2xl border border-white/15 bg-zinc-950/80 overflow-hidden shadow-2xl shadow-black/70"
    >
      {/* Browser / Terminal Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 truncate min-w-0 flex-1 max-w-xl">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                canEmbedIframe ? "bg-emerald-400" : "bg-[#adc6ff]"
              }`}
            />
            <span className="truncate">{displayUrl}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {canEmbedIframe && (
            <>
              <div
                role="group"
                aria-label="Preview viewport size"
                className="hidden sm:flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  aria-pressed={viewport === "desktop"}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                    viewport === "desktop"
                      ? "bg-white text-black font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport("mobile")}
                  aria-pressed={viewport === "mobile"}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                    viewport === "mobile"
                      ? "bg-white text-black font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsLoaded(false);
                  setReloadKey((k) => k + 1);
                }}
                aria-label="Reload live preview"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#adc6ff] hover:bg-[#8eb3ff] text-black font-mono text-xs font-semibold transition-colors"
            >
              <span>Open Live</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Preview Body */}
      {canEmbedIframe && project.liveUrl ? (
        <div
          className="relative w-full bg-[#050506] flex justify-center p-2 sm:p-4"
          aria-busy={!isLoaded}
        >
          <p className="sr-only" role="status">
            {isLoaded ? `${project.title} live preview loaded.` : `Loading ${project.title} live preview.`}
          </p>

          <div
            className={`relative w-full transition-[max-width] duration-300 rounded-xl overflow-hidden border border-white/10 bg-black ${
              viewport === "mobile" ? "max-w-[390px] h-[640px]" : "aspect-[16/10] max-h-[680px]"
            }`}
          >
            {!isLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 flex flex-col justify-between p-6 bg-zinc-950"
              >
                <div className="space-y-3">
                  <div className="h-4 w-32 rounded bg-white/10 animate-pulse" />
                  <div className="h-7 w-2/3 rounded bg-white/10 animate-pulse" />
                  <div className="h-4 w-1/2 rounded bg-white/[0.06] animate-pulse" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-24 rounded-xl bg-white/[0.05] animate-pulse" />
                  <div className="h-24 rounded-xl bg-white/[0.05] animate-pulse" />
                  <div className="h-24 rounded-xl bg-white/[0.05] animate-pulse" />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Connecting to {new URL(project.liveUrl).host}...</span>
                  <span>Live Sandboxed Preview</span>
                </div>
              </div>
            )}

            <iframe
              key={reloadKey}
              src={project.liveUrl}
              title={`${project.title} live website interface preview`}
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setIsLoaded(true)}
              className="w-full h-full border-0 bg-black"
            />
          </div>
        </div>
      ) : (
        /* Structured Fallback for Framing-Restricted (SAMEORIGIN) or CLI / Backend Systems */
        <div className="p-6 sm:p-8 md:p-10 bg-gradient-to-br from-zinc-950 via-[#0a0a0b] to-black">
          <div className="max-w-3xl mx-auto rounded-2xl border border-white/10 bg-black/70 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#adc6ff]/10 border border-[#adc6ff]/25 flex items-center justify-center text-[#adc6ff]">
                  {project.liveUrl ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : (
                    <Terminal className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#adc6ff] block">
                    {project.liveUrl
                      ? "Direct Browser Launch Required"
                      : "Backend / CLI Architecture Showcase"}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {project.title} — {project.tagline}
                  </h2>
                </div>
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">
              {project.liveUrl
                ? `${new URL(project.liveUrl).host} enforces strict X-Frame-Options (SAMEORIGIN) and CSP frame-ancestors security headers, so browsers block embedded previews. Launch the live deployment directly in a new tab or inspect the full README documentation below.`
                : `${project.title} runs as a backend service / CLI runner with automated test suites rather than a public hosted web frontend. Inspect the architecture highlights below and review the full source README.`}
            </p>

            {/* Key Highlights Snapshot */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2.5 font-mono text-xs text-zinc-300">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                  System Execution Summary
                </div>
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-[#adc6ff] flex-shrink-0">&gt;</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Launch Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#adc6ff]" />
                  <span>Inspect Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
