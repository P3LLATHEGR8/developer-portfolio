import type { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import ProjectCard from "@/components/project-card";
import SectionHeading from "@/components/section-heading";
import SocialLinks from "@/components/social-links";
import { identity } from "@/lib/identity";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  description:
    `Selected web projects by ${identity.name} (${identity.alias}), combining front-end development with a UI/UX and product design perspective.`,
};

const aboutParagraphs = [
  "My background is in UI/UX and Product Design, where I've worked on digital experiences across websites, web applications and mobile applications.",
  "At Contech Africa, I worked on interface design, wireframing, prototyping, user research and usability testing, while collaborating with developers to translate design requirements into practical solutions.",
  "I'm now building on that foundation through hands-on front-end development projects, with an interest in creating responsive, accessible and thoughtfully designed web experiences.",
];

const skillGroups = [
  {
    index: "01",
    title: "Front-end development",
    description: "Technologies used in my hands-on front-end projects.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "UI/UX and Product Design",
    description: "Disciplines from my previous design experience.",
    skills: [
      "UI Design",
      "UX Design",
      "Product Design",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Usability Testing",
      "Design Systems",
    ],
  },
  {
    index: "03",
    title: "Development tools and workflow",
    description: "Tools present in the portfolio setup and project workflow.",
    skills: ["GitHub", "ESLint", "npm"],
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section
        id="home"
        className="relative isolate overflow-hidden border-b border-[#242035] bg-[#08070D]"
      >
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 z-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.22)_0%,rgba(196,167,255,0.08)_45%,transparent_72%)] blur-2xl sm:-right-20"
        />
        <div aria-hidden="true" className="technical-grid pointer-events-none absolute inset-0 z-[1]" />
        <div className="relative z-10 mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#AAA2B8] sm:text-xs">
              <span className="h-px w-8 bg-[#A855F7]" />
              Front-end development / UI/UX / Product Design
            </p>
            <h1 className="mt-7 text-[clamp(3.2rem,6.2vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.07em] text-[#F5F2FA]">
              Design-minded.
              <br />
              <span className="purple-text-gradient relative inline-block">
                Built for the web.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 -z-10 h-3 w-[78%] bg-[#A855F7]/35 blur-sm sm:-bottom-2 sm:h-4"
                />
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#AAA2B8] sm:text-lg sm:leading-8">
              My background is in UI/UX and Product Design. I&apos;m developing
              my front-end skills through hands-on projects that bring that
              perspective into responsive web experiences.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#work"
                className="purple-glow-hover inline-flex min-h-13 items-center justify-center gap-3 rounded-sm bg-gradient-to-r from-[#A855F7] to-[#C4A7FF] px-6 text-sm font-semibold text-[#08070D] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(168,85,247,0.35)]"
              >
                Explore selected work
                <ArrowIcon direction="down" />
              </a>
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-sm border border-[#242035] bg-[#12101D]/75 px-6 text-sm font-medium text-[#F5F2FA] transition-colors hover:border-[#A855F7] hover:text-[#C4A7FF]"
              >
                GitHub profile
                <ArrowIcon />
              </a>
            </div>
            <p className="mt-8 text-xs text-[#AAA2B8]">
              Exploring entry-level Front-end Developer opportunities.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -left-7 top-14 h-24 w-24 border border-[#C4A7FF]/40 sm:-left-10 sm:h-32 sm:w-32"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-7 right-5 h-24 w-24 bg-[#A855F7]/65 blur-[1px] sm:-bottom-10 sm:right-8 sm:h-32 sm:w-32"
            />
            <div className="relative border border-[#242035] bg-[#12101D] p-5 shadow-[0_24px_80px_rgba(5,3,14,0.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#242035] pb-4">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.16em] text-[#C4A7FF]">
                    A PRACTICE IN
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F2FA]">
                    Design &amp; development
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center bg-gradient-to-br from-[#A855F7] to-[#C4A7FF] font-mono text-xs font-semibold text-[#08070D]">
                  P.
                </span>
              </div>

              <div className="py-8 sm:py-10">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
                  <span className="h-2 w-2 rounded-full bg-[#C4A7FF]" />
                  <span className="h-2 w-2 rounded-full bg-[#AAA2B8]/35" />
                  <span className="ml-auto font-mono text-[9px] tracking-[0.14em] text-[#AAA2B8]">
                    THINK / MAKE / REFINE
                  </span>
                </div>
                <div className="mt-8 grid grid-cols-[1fr_12px_1fr] items-center gap-3 sm:gap-4">
                  <div className="border border-[#242035] bg-[#0D0B14] p-4 sm:p-5">
                    <p className="font-mono text-[8px] tracking-[0.14em] text-[#AAA2B8] sm:text-[9px]">
                      THE QUESTION
                    </p>
                    <p className="mt-3 text-sm font-medium leading-snug text-[#F5F2FA] sm:text-base">
                      What does this
                      <br />
                      need to feel like?
                    </p>
                    <div className="purple-glow mt-5 h-1 w-10 bg-[#A855F7]" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-px w-3 bg-[#C4A7FF]"
                  />
                  <div className="border border-[#242035] bg-[#1A1725] p-4 sm:p-5">
                    <p className="font-mono text-[8px] tracking-[0.14em] text-[#C4A7FF] sm:text-[9px]">
                      THE INTERFACE
                    </p>
                    <div className="mt-4 space-y-2.5">
                      <div className="h-2 w-full bg-[#AAA2B8]/25" />
                      <div className="h-2 w-4/5 bg-[#AAA2B8]/15" />
                      <div className="mt-4 flex gap-2">
                        <div className="h-8 flex-1 bg-gradient-to-r from-[#A855F7] to-[#C4A7FF]" />
                        <div className="h-8 w-8 border border-[#242035]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#242035] pt-4 text-[9px] tracking-[0.13em] text-[#AAA2B8]">
                <span>UI/UX + PRODUCT DESIGN</span>
                <span>FRONT-END DEVELOPMENT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="A growing practice, built project by project."
            description="A selection of front-end demonstrations that bring product thinking, interface design, and implementation together."
          />
          <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-[#AAA2B8]">
            ATELIER and SLOTLY are front-end demonstrations. Reignvella hands
            orders off to WhatsApp rather than processing them on the site.
          </p>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 border-y border-[#242035] bg-[#0D0B14] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="02"
            eyebrow="About"
            title="From design experience to front-end practice."
          />
          <div className="mt-10 divide-y divide-[#242035] border-y border-[#242035]">
            {aboutParagraphs.map((paragraph, index) => (
              <div
                key={paragraph}
                className="grid gap-3 py-6 md:grid-cols-[100px_minmax(0,1fr)] md:gap-8 md:py-7"
              >
                <span className="font-mono text-xs tracking-[0.14em] text-[#C4A7FF]">
                  0{index + 1}
                </span>
                <p className="max-w-4xl text-sm leading-7 text-[#AAA2B8] sm:text-base">
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title="Skills and technologies."
            description="A growing combination of front-end development technologies and established design and product experience."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {skillGroups.slice(0, 2).map((group) => (
              <article
                key={group.index}
                className="border border-[#242035] bg-[#12101D] p-6 sm:p-8"
              >
                <p className="font-mono text-xs tracking-[0.14em] text-[#C4A7FF]">
                  {group.index}
                </p>
                <h3 className="mt-5 text-lg font-medium text-[#F5F2FA]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#AAA2B8]">
                  {group.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-[#242035] bg-[#0D0B14] px-3 py-2 text-xs text-[#F5F2FA]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <article className="mt-5 border border-[#242035] bg-[#0D0B14] p-5 sm:p-6 md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs tracking-[0.14em] text-[#C4A7FF]">
                {skillGroups[2].index}
              </p>
              <h3 className="mt-3 text-base font-medium text-[#F5F2FA]">
                {skillGroups[2].title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#AAA2B8]">
                {skillGroups[2].description}
              </p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2 md:mt-0 md:justify-end">
              {skillGroups[2].skills.map((skill) => (
                <li
                  key={skill}
                  className="border border-[#242035] bg-[#12101D] px-3 py-2 text-xs text-[#AAA2B8]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[100px_minmax(0,1fr)_auto] md:items-end md:gap-8">
          <p className="pt-2 font-mono text-xs tracking-[0.16em] text-[#C4A7FF]">
            04 / CONTACT
          </p>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4A7FF]">
              Next chapter
            </p>
            <p className="mt-3 text-lg font-medium text-[#F5F2FA]">
              {identity.name}
            </p>
            <p className="mt-1 font-mono text-xs tracking-[0.14em] text-[#C4A7FF]">
              {identity.alias}
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-[#F5F2FA] sm:text-4xl lg:text-5xl">
              Building toward thoughtful front-end work.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#AAA2B8] sm:text-base">
              I&apos;m exploring entry-level Front-end Developer opportunities.
              For project code and updates, find me on GitHub.
            </p>
            <a
              href={`mailto:${identity.email}`}
              className="mt-5 inline-flex w-fit text-sm text-[#C4A7FF] underline decoration-[#A855F7]/60 underline-offset-4 transition-colors hover:text-[#F5F2FA] focus-visible:outline-offset-4"
            >
              {identity.email}
            </a>
            <SocialLinks className="mt-4 flex-wrap" />
          </div>
          <Link
            href={identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="purple-glow-hover inline-flex min-h-13 items-center justify-center gap-3 justify-self-start rounded-sm bg-gradient-to-r from-[#A855F7] to-[#C4A7FF] px-6 text-sm font-semibold text-[#08070D] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(168,85,247,0.35)] md:justify-self-end"
          >
            Visit GitHub
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
