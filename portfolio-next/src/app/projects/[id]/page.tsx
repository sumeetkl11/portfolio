import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, ExternalLink, BookOpen } from "lucide-react";
import { projects } from "@/lib/data";
import { projectReadmes } from "@/lib/projectReadmes";
import ProjectPreviewBox from "@/components/projects/ProjectPreviewBox";
import ReadmeRenderer from "@/components/projects/ReadmeRenderer";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return { title: "Project Not Found | Sumeet Kanhiya" };
  }
  return {
    title: `${project.title} | Sumeet Kanhiya`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — Sumeet Kanhiya`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projectIndex = projects.findIndex((p) => p.id === id);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;
  const readmeMarkdown = projectReadmes[project.id] || project.description;

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col selection:bg-white/20">
      {/* Top Bar Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-200 hover:text-white border border-white/10 text-xs font-mono transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-[#adc6ff]" />
                <span>GitHub Repo</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#adc6ff] hover:bg-[#8eb3ff] text-black font-semibold text-xs font-mono transition-colors"
              >
                <span>Live Deployment</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14 space-y-10">
        {/* Project Header */}
        <section className="space-y-6 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#adc6ff]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-zinc-500">
              Project {String(projectIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-zinc-300 font-light max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Metrics & Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 font-mono">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">
                    {metric.label}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-white mt-1 block">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-8 flex flex-wrap items-center gap-2 content-center">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-lg bg-white/5 text-zinc-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Live Interface Box */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-[#adc6ff]">
              Live Interface &amp; Preview
            </h2>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-zinc-400 hover:text-white underline underline-offset-4"
              >
                {project.liveUrl}
              </a>
            )}
          </div>
          <ProjectPreviewBox project={project} />
        </div>

        {/* Simplified Recruiter-Friendly Documentation */}
        <section
          aria-label="Project overview and skills breakdown"
          className="rounded-2xl border border-white/10 bg-zinc-950/60 p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-[#adc6ff]" />
              <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-[#adc6ff] font-semibold">
                Project Overview &amp; Architecture
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              Built by Sumeet Kanhiya
            </span>
          </div>

          <ReadmeRenderer
            markdown={readmeMarkdown}
            repoUrl={project.repoUrl}
            defaultBranch={project.defaultBranch}
          />
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#adc6ff]/40 hover:bg-white/[0.04] transition-colors flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                  Previous Project
                </span>
                <span className="text-base font-bold text-white group-hover:text-[#adc6ff] transition-colors">
                  {prevProject.title}
                </span>
              </div>
              <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-[#adc6ff] group-hover:-translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#adc6ff]/40 hover:bg-white/[0.04] transition-colors flex items-center justify-between sm:text-right sm:flex-row-reverse"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">
                  Next Project
                </span>
                <span className="text-base font-bold text-white group-hover:text-[#adc6ff] transition-colors">
                  {nextProject.title}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#adc6ff] group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
