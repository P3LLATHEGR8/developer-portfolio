import type { Project } from "@/lib/projects";
import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";
import Image from "next/image";

function AtelierPreview() {
  return (
    <Image
      src="/images/projects/atelier/homepage.png"
      alt="ATELIER homepage showing its fashion storefront and collection link."
      fill
      sizes="(max-width: 1024px) 100vw, 40vw"
      className="object-contain"
    />
  );
}

function SlotlyPreview() {
  return (
    <Image
      src="/images/projects/slotly/slotly-homepage.png"
      alt="SLOTLY homepage showing its appointment booking introduction and sample booking flow."
      fill
      sizes="(max-width: 1024px) 100vw, 40vw"
      className="object-contain"
    />
  );
}

function ReignvellaPreview() {
  return (
    <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
      <Image
        src="/images/projects/reignvella/hero-section.webp"
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#18362F]/80 via-[#18362F]/15 to-[#18362F]/10"
      />
      <div className="relative z-10 flex items-center justify-between border-b border-white/25 pb-3 text-[8px] tracking-[0.16em] text-white/85 sm:text-[10px]">
        <span className="font-serif text-sm tracking-[0.08em] sm:text-base">
          THE REIGNVELLA
        </span>
        <span>SUITES &amp; APARTMENTS MENU</span>
      </div>
      <div className="relative z-10">
        <p className="font-mono text-[7px] tracking-[0.16em] text-[#FFDF00] sm:text-[9px]">
          ORIGINAL HERO ARTWORK
        </p>
        <p className="mt-2 max-w-[16rem] font-serif text-3xl leading-[0.95] tracking-[-0.035em] text-white sm:text-5xl">
          Good meals
          <br />
          generously served.
        </p>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.name.toLowerCase()}`}
      className="group flex h-full flex-col border border-[#242035] bg-[#12101D] transition duration-300 hover:-translate-y-1 hover:border-[#A855F7]/60 hover:shadow-[0_24px_70px_rgba(76,29,149,0.2)]"
    >
      <div
        role="img"
        aria-label={project.previewLabel}
        className={`relative aspect-[1.42] overflow-hidden ${
          project.preview === "reignvella"
            ? "bg-[#18362F]"
            : project.preview === "atelier"
              ? "bg-[#F5F2F0]"
              : "bg-[#F8FAF9]"
        }`}
      >
        {project.preview === "atelier" ? (
          <AtelierPreview />
        ) : project.preview === "slotly" ? (
          <SlotlyPreview />
        ) : (
          <>
            <ReignvellaPreview />
            <div
              aria-hidden="true"
              className="technical-grid pointer-events-none absolute inset-0 z-10 opacity-30"
            />
          </>
        )}
        <span className="absolute bottom-3 left-3 border border-[#242035] bg-[#12101D]/95 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#F5F2FA] sm:bottom-4 sm:left-4 sm:text-[9px]">
          {project.previewLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.13em] text-[#C4A7FF]">
              {project.number} / {project.category}
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.045em] text-[#F5F2FA] sm:text-3xl">
              {project.name}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-[#242035] text-[#C4A7FF] transition-colors group-hover:border-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-[#08070D]"
          >
            <ArrowIcon className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-6 text-[#AAA2B8]">
          {project.description}
        </p>

        <ul
          aria-label={`${project.name} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="border border-[#242035] px-2.5 py-1.5 text-[10px] tracking-[0.02em] text-[#AAA2B8]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#242035] pt-5">
          {project.caseStudyUrl && (
            <Link
              href={project.caseStudyUrl}
              aria-label={`Read the ${project.name} case study`}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#C4A7FF] transition-colors hover:text-[#F5F2FA]"
            >
              Read case study
              <ArrowIcon />
            </Link>
          )}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} live demo in a new tab`}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
          >
            Live demo
            <ArrowIcon />
          </a>
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} GitHub repository in a new tab`}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
          >
            GitHub repository
            <ArrowIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
