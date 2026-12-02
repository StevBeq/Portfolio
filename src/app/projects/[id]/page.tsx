import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Monitor, Smartphone } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { STEVBEQ_PROFILE, STEVBEQ_PROJECTS } from "@/data/stevbeq";

export function generateStaticParams() {
  return STEVBEQ_PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = STEVBEQ_PROJECTS.find((item) => item.id === id);

  if (!project) {
    return {
      title: `Project Not Found | ${STEVBEQ_PROFILE.handle}`,
    };
  }

  return {
    title: `${project.title} — ${project.subtitle} | ${STEVBEQ_PROFILE.handle}`,
    description: project.overview,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const currentIdx = STEVBEQ_PROJECTS.findIndex((item) => item.id === id);

  if (currentIdx === -1) {
    notFound();
  }

  const project = STEVBEQ_PROJECTS[currentIdx];
  const prevProject =
    STEVBEQ_PROJECTS[(currentIdx - 1 + STEVBEQ_PROJECTS.length) % STEVBEQ_PROJECTS.length];
  const nextProject = STEVBEQ_PROJECTS[(currentIdx + 1) % STEVBEQ_PROJECTS.length];
  const isMobileApp = project.previewType === "mobile";

  return (
    <main className="min-h-screen w-full bg-[#F4F5F8] text-[#10131A] selection:bg-[#2F6BF2] selection:text-white">
      {/* Subtle Top Royal-Blue Studio Line */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#2F6BF2] via-[#7EA6F8] to-[#2F6BF2]" />

      {/* Top Navigation Chrome */}
      <header className="sticky top-0 z-30 border-b border-[#10131A]/[0.08] bg-[#F4F5F8]/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/#selected-projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-[#10131A]/75 uppercase transition hover:text-[#2F6BF2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>

          <span className="hidden font-mono text-[11px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase sm:inline">
            {project.index} / 0{STEVBEQ_PROJECTS.length} · CASE STUDY
          </span>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#10131A]/70 transition hover:text-[#10131A]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#2F6BF2] px-3 py-1 font-bold text-white transition hover:bg-[#10131A]"
              >
                <span>Live Site</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Editorial Hero Intro */}
        <section className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6BF2] px-3 py-1 font-bold tracking-wider text-white">
              {isMobileApp ? (
                <Smartphone className="h-3 w-3" />
              ) : (
                <Monitor className="h-3 w-3" />
              )}
              {isMobileApp ? "MOBILE APPLICATION" : "WEB PLATFORM"}
            </span>
            <span className="rounded-full border border-[#10131A]/10 bg-white px-3 py-1 font-semibold tracking-wider text-[#10131A]/70">
              {project.category}
            </span>
            <span className="rounded-full border border-[#10131A]/10 bg-white px-3 py-1 font-semibold tracking-wider text-[#10131A]/55">
              {project.year}
            </span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-[#10131A] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="font-serif-italic mt-2 text-2xl text-[#2F6BF2] sm:text-3xl">
            {project.subtitle}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#10131A]/75 sm:text-lg">
            {project.overview}
          </p>
        </section>

        {/* Studio Visual Showcase Frame */}
        <section className="relative mt-10 overflow-hidden rounded-[28px] border border-[#10131A]/[0.08] bg-white p-5 shadow-[0_24px_60px_rgba(47,107,242,0.14)] sm:p-9">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 86% 14%, rgba(199,216,252,0.5) 0%, transparent 48%), radial-gradient(circle at 14% 88%, rgba(157,184,251,0.22) 0%, transparent 44%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-center py-2">
            {isMobileApp ? (
              <div className="flex w-full items-center justify-center gap-5 sm:gap-9">
                <div className="relative aspect-[39/80] w-44 -translate-y-2 overflow-hidden rounded-[28px] border-[4px] border-[#10131A] bg-white p-1 shadow-[0_24px_56px_rgba(47,107,242,0.22)] sm:w-64 sm:rounded-[38px] sm:border-[5px]">
                  <img
                    src={project.previewImages[0]}
                    alt={`${project.title} primary mobile preview`}
                    className="h-full w-full rounded-[22px] object-cover object-top sm:rounded-[31px]"
                  />
                </div>
                <div className="relative aspect-[39/80] w-44 translate-y-2 overflow-hidden rounded-[28px] border-[4px] border-[#10131A] bg-white p-1 shadow-[0_24px_56px_rgba(47,107,242,0.22)] sm:w-64 sm:rounded-[38px] sm:border-[5px]">
                  <img
                    src={project.previewImages[1] ?? project.previewImages[0]}
                    alt={`${project.title} secondary mobile preview`}
                    className="h-full w-full rounded-[22px] object-cover object-top sm:rounded-[31px]"
                  />
                </div>
              </div>
            ) : (
              <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border border-[#10131A]/10 bg-white shadow-[0_24px_60px_rgba(47,107,242,0.16)]">
                <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#10131A]/[0.08] bg-[#F4F5F8] px-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10131A]/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10131A]/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2F6BF2]/65" />
                  </div>
                  <span className="rounded-md bg-white px-3 py-0.5 font-mono text-[10px] tracking-wider text-[#10131A]/55 shadow-2xs">
                    stevbeq.dev/builds/{project.id}
                  </span>
                  <span className="font-mono text-[10px] text-[#10131A]/45">{project.year}</span>
                </div>

                <div className="relative aspect-video w-full overflow-hidden bg-[#0B0D12]">
                  <img
                    src={project.previewImages[0]}
                    alt={`${project.title} web interface preview`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Detailed Breakdown Grid */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Case Study Narrative */}
          <div className="space-y-6 lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[#10131A]/[0.08] bg-white p-6 shadow-xs">
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase">
                  THE CHALLENGE
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#10131A]/75">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-[24px] border border-[#10131A]/[0.08] bg-white p-6 shadow-xs">
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase">
                  OUTCOME
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#10131A]/75">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#10131A]/[0.08] bg-white p-6 shadow-xs sm:p-7">
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase">
                ARCHITECTURE &amp; IMPLEMENTATION
              </p>

              <div className="mt-5 space-y-4">
                {project.architecture.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 border-b border-[#10131A]/[0.07] pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C7D8FC]/60 font-mono text-[11px] font-bold text-[#2F6BF2]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#10131A]/80">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-[#10131A]/[0.08] bg-white p-6 shadow-xs sm:p-7">
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase">
                KEY HIGHLIGHTS
              </p>
              <ul className="mt-4 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#10131A]/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2F6BF2]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Technical Specs Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[24px] border border-[#10131A]/[0.08] bg-white p-6 shadow-xs">
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#2F6BF2] uppercase">
                SPECIFICATIONS
              </p>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="border-b border-[#10131A]/[0.07] pb-3">
                  <dt className="font-mono text-[10px] tracking-wider text-[#10131A]/45 uppercase">
                    Role
                  </dt>
                  <dd className="mt-1 font-semibold text-[#10131A]">{project.role}</dd>
                </div>
                <div className="border-b border-[#10131A]/[0.07] pb-3">
                  <dt className="font-mono text-[10px] tracking-wider text-[#10131A]/45 uppercase">
                    Timeline
                  </dt>
                  <dd className="mt-1 font-semibold text-[#10131A]">{project.year}</dd>
                </div>
                <div className="border-b border-[#10131A]/[0.07] pb-3">
                  <dt className="font-mono text-[10px] tracking-wider text-[#10131A]/45 uppercase">
                    Platform
                  </dt>
                  <dd className="mt-1 font-semibold text-[#10131A]">
                    {isMobileApp ? "Android / iOS (Flutter)" : "Responsive Web Application"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-wider text-[#10131A]/45 uppercase">
                    Stack
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#10131A]/[0.08] bg-[#F4F5F8] px-2.5 py-1 font-mono text-[11px] font-medium text-[#10131A]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#10131A]/[0.08] pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2F6BF2] px-4 py-2.5 font-mono text-xs font-bold text-white shadow-[0_10px_24px_rgba(47,107,242,0.28)] transition hover:bg-[#10131A]"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#10131A]/15 bg-[#F4F5F8] px-4 py-2.5 font-mono text-xs font-bold text-[#10131A] transition hover:border-[#2F6BF2] hover:text-[#2F6BF2]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Open Repository</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>
        </section>

        {/* Bottom Prev / Next Case Study Switcher */}
        <nav
          aria-label="Project navigation"
          className="mt-12 grid grid-cols-1 gap-4 border-t border-[#10131A]/[0.08] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.id}`}
            className="group flex flex-col justify-between rounded-[20px] border border-[#10131A]/[0.08] bg-white p-5 transition hover:border-[#2F6BF2]/45 hover:shadow-[0_14px_34px_rgba(47,107,242,0.12)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-[#10131A]/45 uppercase group-hover:text-[#2F6BF2]">
              <ArrowLeft className="h-3 w-3" /> Previous Work
            </span>
            <span className="font-display mt-2 text-lg font-extrabold text-[#10131A]">
              {prevProject.index} · {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group flex flex-col items-end justify-between rounded-[20px] border border-[#10131A]/[0.08] bg-white p-5 text-right transition hover:border-[#2F6BF2]/45 hover:shadow-[0_14px_34px_rgba(47,107,242,0.12)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-[#10131A]/45 uppercase group-hover:text-[#2F6BF2]">
              Next Work <ArrowRight className="h-3 w-3" />
            </span>
            <span className="font-display mt-2 text-lg font-extrabold text-[#10131A]">
              {nextProject.index} · {nextProject.title}
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
