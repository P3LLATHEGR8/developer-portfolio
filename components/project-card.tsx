import type { Project } from "@/lib/projects";
import ArrowIcon from "@/components/arrow-icon";
import Link from "next/link";

function AtelierPreview() {
  return (
    <div className="project-preview-atelier flex h-full flex-col justify-between p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-[#242035] pb-3 text-[8px] tracking-[0.18em] text-[#F5F2FA] sm:text-[10px]">
        <span className="font-serif text-sm tracking-[0.22em] sm:text-base">
          ATELIER
        </span>
        <span>FASHION STOREFRONT</span>
      </div>
      <div className="grid grid-cols-[1fr_0.7fr] items-end gap-3 sm:gap-6">
        <div>
          <p className="text-[7px] tracking-[0.2em] text-[#C4A7FF] sm:text-[9px]">
            PRODUCT DISCOVERY
          </p>
          <p className="mt-2 font-serif text-3xl leading-[0.93] tracking-[-0.04em] text-[#F5F2FA] sm:mt-3 sm:text-5xl">
            Browse the
            <br />
            collection.
          </p>
          <span className="mt-3 inline-block border-b border-[#C4A7FF] pb-1 text-[7px] tracking-[0.16em] text-[#F5F2FA] sm:mt-5 sm:text-[9px]">
            EXPLORE THE COLLECTION
          </span>
        </div>
        <div className="relative aspect-[0.78] overflow-hidden bg-[#242035]">
          <div className="absolute -left-[20%] top-[15%] h-[95%] w-[100%] rotate-[-12deg] bg-gradient-to-br from-[#A855F7]/80 to-[#4D3769]" />
          <div className="absolute left-[38%] top-[24%] h-[68%] w-[38%] rotate-[7deg] border border-[#C4A7FF]/45 bg-[#171322]/75" />
          <span className="absolute bottom-2 right-2 font-mono text-[8px] text-white/85">
            01 / EDIT
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#242035] pt-3 text-[7px] tracking-[0.16em] text-[#AAA2B8] sm:text-[9px]">
        <span>SHOPPING BAG</span>
        <span>01 - 04</span>
      </div>
    </div>
  );
}

function SlotlyPreview() {
  return (
    <div className="project-preview-slotly flex h-full flex-col p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[8px] tracking-[0.16em] text-white/75 sm:text-[10px]">
        <span className="font-semibold tracking-[0.2em] text-white">SLOTLY</span>
        <span>APPOINTMENT BOOKING</span>
      </div>
      <div className="my-auto grid grid-cols-[0.65fr_1fr] items-center gap-3 sm:gap-6">
        <div className="relative aspect-square">
          <div className="absolute inset-[8%] rounded-full border border-[#C4A7FF]/50" />
          <div className="absolute inset-[21%] rounded-full border border-white/20" />
          <div className="purple-glow absolute inset-[34%] rounded-full bg-[#A855F7]" />
          <span className="absolute left-0 top-[22%] text-[7px] tracking-[0.15em] text-white/60 sm:text-[9px]">
            SELECT
          </span>
          <span className="absolute bottom-[13%] right-0 text-[7px] tracking-[0.15em] text-white/60 sm:text-[9px]">
            BOOK
          </span>
        </div>
        <div className="rounded-sm border border-[#242035] bg-[#12101D] p-3 shadow-xl sm:p-5">
          <p className="text-[7px] font-medium tracking-[0.15em] text-[#C4A7FF] sm:text-[9px]">
            DEMO BOOKING FLOW
          </p>
          <p className="mt-2 text-sm font-medium leading-tight tracking-[-0.03em] text-[#F5F2FA] sm:mt-3 sm:text-xl">
            Booking details
          </p>
          <div className="mt-3 space-y-2 border-t border-[#242035] pt-2.5 text-[8px] text-[#AAA2B8] sm:mt-4 sm:pt-3 sm:text-[10px]">
            <div className="flex items-center justify-between">
              <span>Service</span>
              <span className="h-1.5 w-10 bg-[#C4A7FF]/35" />
            </div>
            <div className="flex items-center justify-between">
              <span>Provider</span>
              <span className="h-1.5 w-8 bg-[#C4A7FF]/35" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[7px] text-[#C4A7FF] sm:text-[9px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            SELECT A TIME
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#242035] pt-3 text-[7px] tracking-[0.16em] text-[#AAA2B8] sm:text-[9px]">
        <span>APPOINTMENT BOOKING</span>
        <span>FRONT-END DEMO</span>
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
          project.preview === "atelier"
            ? "bg-[#191526]"
            : "bg-[#171322]"
        }`}
      >
        <div aria-hidden="true" className="absolute inset-0">
          {project.preview === "atelier" ? <AtelierPreview /> : <SlotlyPreview />}
        </div>
        <div
          aria-hidden="true"
          className="technical-grid pointer-events-none absolute inset-0 z-10 opacity-30"
        />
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
