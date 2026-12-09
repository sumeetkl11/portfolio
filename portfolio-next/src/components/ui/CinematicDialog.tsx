"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X, ArrowUpRight, Code2 } from "lucide-react";
import { type Project } from "@/types";
import { useLenis } from "@/components/layout/SmoothScroll";

interface CinematicDialogProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CinematicDialog({ project, isOpen, onClose }: CinematicDialogProps) {
  const lenis = useLenis();
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && project) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isOpen, project, lenis]);

  useEffect(() => {
    if (!isOpen || !project) return;

    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        backdropFilter: "blur(20px)",
        duration: 0.45,
        ease: "power3.out",
        pointerEvents: "auto",
      });
    }

    if (dialogRef.current) {
      gsap.fromTo(
        dialogRef.current,
        { scale: 0.94, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: "expo.out", delay: 0.04 }
      );
    }

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out", delay: 0.15 }
      );
    }
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} architecture details`}
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 opacity-0 pointer-events-none bg-black/50"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className="w-full max-w-5xl bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative max-h-full flex flex-col opacity-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 lg:p-16 hide-scrollbar">
          <div ref={contentRef} className="max-w-3xl">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-4">
              {project.category}
            </span>
            
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-6">
              {project.title}
            </h2>
            
            <p className="text-xl md:text-2xl text-zinc-300 font-light leading-relaxed mb-12">
              {project.tagline}
            </p>
            
            <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent mb-12" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">The Challenge</h3>
                <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>
              </div>
              
              <div>
                <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech: string) => (
                    <span key={tech} className="text-xs uppercase font-mono tracking-wider px-3 py-1.5 rounded-full bg-white/5 text-zinc-300 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 pt-8">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform duration-300"
                >
                  Visit Live Site
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 bg-white/5 border border-white/10 text-white px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors duration-300"
                >
                  <Code2 className="w-4 h-4" />
                  View Source
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
