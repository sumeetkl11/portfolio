import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, MapPin, Mail, ShieldCheck, Phone } from "lucide-react";
import {
  profile,
  experiences,
  education,
  projects,
  skillCategories,
  coreCompetencies,
} from "@/lib/data";
import { certifications } from "@/lib/certifications";
import PrintResumeButton from "@/components/ui/PrintResumeButton";
import ResumeViewToggle from "@/components/ui/ResumeViewToggle";

export const metadata: Metadata = {
  title: "Sumeet Kanhiya | Curriculum Vitae & Resume",
  description: "Official Resume and Curriculum Vitae of Sumeet Kanhiya, Full Stack Engineer | TypeScript, Java (Spring Boot) & Python.",
  openGraph: {
    title: "Sumeet Kanhiya | Curriculum Vitae & Resume",
    description: "Official Resume and Curriculum Vitae of Sumeet Kanhiya, Full Stack Engineer | TypeScript, Java (Spring Boot) & Python.",
    url: "https://sumeetkanhiya.vercel.app/resume",
    siteName: "Sumeet Kanhiya",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "Sumeet Kanhiya CV" }],
  },
};

export default function ResumePage() {
  const hasLocalPdf = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || (hasLocalPdf ? "/resume.pdf" : "");

  return (
    <div className="min-h-screen print:min-h-0 bg-black text-white print:bg-white print:text-black flex flex-col selection:bg-white/20">
      {/* Top Bar Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl px-6 py-4 print:hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0077B5]/15 hover:bg-[#0077B5]/25 text-[#0077B5] border border-[#0077B5]/30 text-xs font-mono transition-colors"
            >
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 text-xs font-mono transition-colors"
            >
              <span>GitHub</span>
            </a>
            {resumeUrl ? (
              <>
                <PrintResumeButton label="Print Original CV" pdfUrl={resumeUrl} />
                <a
                  href={resumeUrl}
                  download="Sumeet_Kanhiya_CV.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs md:text-sm font-semibold border border-white/15 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV (PDF)</span>
                </a>
              </>
            ) : (
              <PrintResumeButton label="Print / Save PDF" />
            )}
          </div>
        </div>
      </header>

      {/* Main Document Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 md:p-8 print:p-0 flex flex-col">
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 print:border-zinc-300 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 print:hidden">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
                Official Curriculum Vitae · 2026
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase">
              {profile.name}
            </h1>
            <p className="text-sm font-mono text-zinc-400 print:text-zinc-700 mt-1 flex flex-wrap items-center gap-3">
              <span>{profile.tagline}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {profile.location}
              </span>
              {profile.phone && (
                <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1 hover:text-white print:text-zinc-800">
                  <Phone className="w-3.5 h-3.5" /> {profile.phone}
                </a>
              )}
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:text-white print:text-zinc-800">
                <Mail className="w-3.5 h-3.5" /> {profile.email}
              </a>
            </p>
          </div>

          {resumeUrl && (
            <div className="flex items-center gap-3 text-xs font-mono print:hidden">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Native Viewer</span>
              </a>
            </div>
          )}
        </div>

        <ResumeViewToggle
          hasPdf={Boolean(resumeUrl)}
          pdfSlot={
            resumeUrl ? (
              <div className="flex-1 w-full min-h-[78vh] rounded-2xl border border-white/15 bg-zinc-950/60 overflow-hidden shadow-2xl relative">
                <object
                  data={`${resumeUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                  type="application/pdf"
                  className="w-full h-full min-h-[78vh]"
                >
                  <div className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[500px]">
                    <p className="text-zinc-300 mb-4 text-sm">
                      Your browser doesn&apos;t support embedded PDFs.
                    </p>
                    <a
                      href={resumeUrl}
                      download="Sumeet_Kanhiya_CV.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Sumeet&apos;s CV Directly
                    </a>
                  </div>
                </object>
              </div>
            ) : null
          }
          atsSlot={
            <div className="space-y-8 rounded-2xl border border-white/10 bg-zinc-950/60 p-6 md:p-10 print:border-none print:bg-white print:p-0 print:space-y-5">
            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-2.5">
                Professional Summary
              </h2>
              <p className="text-sm md:text-base text-zinc-300 print:text-zinc-800 leading-relaxed">{profile.bio}</p>
            </section>

            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-3">
                Technical Skills
              </h2>
              <div className="space-y-2">
                {skillCategories.map((group) => (
                  <div key={group.category} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs md:text-sm">
                    <span className="font-mono text-zinc-400 print:text-zinc-700 print:font-semibold sm:w-48 flex-shrink-0">
                      {group.category}:
                    </span>
                    <span className="text-zinc-200 print:text-zinc-800 leading-relaxed">
                      {group.items.join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-4">
                Professional Experience
              </h2>
              <div className="space-y-5">
                {experiences.map((exp) => (
                  <div key={exp.id} className="border-l border-white/15 print:border-zinc-300 pl-4 print:break-inside-avoid">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-bold text-white print:text-black">{exp.role} · {exp.company}</h3>
                      <span className="text-xs font-mono text-zinc-400 print:text-zinc-600">{exp.period}</span>
                    </div>
                    {exp.highlights && exp.highlights.length > 0 ? (
                      <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-zinc-400 print:text-zinc-800 mt-2 leading-relaxed">
                        {exp.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-zinc-400 print:text-zinc-800 mt-1.5 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-4 print:break-after-avoid">
                Featured Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-4 print:gap-3">
                {projects.map((p) => (
                  <div key={p.id} className="p-4 print:p-3 rounded-xl bg-white/[0.03] border border-white/10 print:border-zinc-300 print:bg-white flex flex-col justify-between gap-2 print:break-inside-avoid">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-white print:text-black">{p.title}</h3>
                        <span className="text-[10px] font-mono text-zinc-400 print:text-zinc-600 uppercase">
                          {p.category.split("·")[0]}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 print:text-zinc-800 mt-1.5 leading-relaxed">{p.description}</p>
                      <div className="flex flex-wrap gap-3 text-[11px] font-mono text-[#adc6ff] print:text-zinc-700 mt-2">
                        {p.metrics.map((m) => (
                          <span key={m.label}>{m.label}: {m.value}</span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/5 print:border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-400 print:text-zinc-700">
                      <span>{p.techStack.join(" · ")}</span>
                      <div className="flex items-center gap-2.5 print:hidden">
                        {p.liveUrl && (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-white underline">
                            Live ↗
                          </a>
                        )}
                        {p.repoUrl && (
                          <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline">
                            Code ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-3 print:break-after-avoid">
                Core Competencies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 print:gap-2.5">
                {coreCompetencies.map((comp) => (
                  <div key={comp.title} className="p-3.5 print:p-3 rounded-xl bg-white/[0.02] border border-white/10 print:border-zinc-300 print:bg-white print:break-inside-avoid">
                    <h3 className="text-xs font-bold text-white print:text-black mb-1">{comp.title}</h3>
                    <p className="text-xs text-zinc-400 print:text-zinc-700 leading-relaxed">{comp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-4 print:break-after-avoid">
                Verified Certifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-4 print:gap-3">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-4 print:p-3 rounded-xl bg-white/[0.03] border border-white/10 print:border-zinc-300 print:bg-white flex flex-col justify-between gap-2 print:break-inside-avoid">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 print:text-zinc-700 mb-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{cert.issuer} · {cert.issueDate}</span>
                      </div>
                      <h3 className="font-bold text-white print:text-black text-sm">{cert.title}</h3>
                      {cert.credentialId && (
                        <p className="text-[10px] font-mono text-zinc-500 print:text-zinc-600 mt-1 break-all">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-mono print:hidden">
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:text-emerald-300 underline"
                        >
                          Credly Verify ↗
                        </a>
                      )}
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-300 hover:text-white underline"
                        >
                          Certificate PDF ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="print:break-inside-avoid">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#adc6ff] print:text-black print:font-bold mb-3">
                Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="border-l border-white/15 print:border-zinc-300 pl-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold text-white print:text-black">{edu.degree} — {edu.institution}</h3>
                    <span className="text-xs font-mono text-zinc-400 print:text-zinc-600">{edu.period}</span>
                  </div>
                  <p className="text-sm text-zinc-400 print:text-zinc-800 mt-1">{edu.description}</p>
                  {edu.coursework && edu.coursework.length > 0 && (
                    <p className="text-xs text-zinc-400 print:text-zinc-700 mt-1.5">
                      <span className="font-mono text-zinc-300 print:text-black">Core Coursework:</span>{" "}
                      {edu.coursework.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </section>
          </div>
          }
        />
      </main>
    </div>
  );
}
