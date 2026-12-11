import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Reignvella Suites & Apartments | Case Study",
  description:
    "A digital menu website for browsing Reignvella Suites & Apartments' food and drinks menu and handing off an order through WhatsApp.",
};

function getReignvellaProject() {
  const project = projects.find(
    (item) => item.name === "Reignvella Suites & Apartments",
  );
  if (!project) {
    throw new Error("Reignvella project data is required for its case study.");
  }
  return project;
}

const reignvellaProject = getReignvellaProject();

const orderSteps = [
  {
    number: "01",
    title: "Browse menu sections",
    description:
      "Choose Foods or Drinks, then narrow the displayed items by category.",
  },
  {
    number: "02",
    title: "Build an order",
    description:
      "Add menu items and adjust quantities in the order drawer.",
  },
  {
    number: "03",
    title: "Continue in WhatsApp",
    description:
      "Review an estimated total and open a pre-filled message to complete the handoff.",
  },
];

const technologies = ["HTML5", "CSS3", "Vanilla JavaScript"];

const implementationNotes = [
  {
    title: "Page structure",
    description:
      "The menu is a single HTML page with a hero, menu browsing area, service information, and contact footer.",
  },
  {
    title: "Menu rendering",
    description:
      "JavaScript arrays provide menu items and category groupings; the section tabs and category buttons update the displayed cards.",
  },
  {
    title: "Order state",
    description:
      "The order drawer calculates item count and estimated total in browser memory. The cart is not persisted across page reloads.",
  },
  {
    title: "External resources",
    description:
      "The site loads Fraunces and DM Sans from Google Fonts and Lucide icons from a CDN.",
  },
];

export default function ReignvellaCaseStudy() {
  return (
    <main id="main-content">
      <section className="relative isolate overflow-hidden border-b border-[#242035] bg-[#08070D]">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.2)_0%,rgba(196,167,255,0.07)_45%,transparent_72%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="technical-grid pointer-events-none absolute inset-0 -z-10"
        />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-12 lg:pb-24">
          <Link
            href="/#work"
            className="inline-flex min-h-10 items-center gap-2 text-xs text-[#AAA2B8] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
          >
            <ArrowIcon direction="left" />
            Back to selected work
          </Link>

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF] sm:text-xs">
                E-menu website / Hospitality
              </p>
              <h1 className="mt-5 text-4xl font-medium tracking-[-0.06em] text-[#F5F2FA] sm:text-6xl lg:text-7xl">
                Reignvella Suites &amp; Apartments
              </h1>
              <p className="mt-6 max-w-3xl text-2xl leading-tight tracking-[-0.04em] text-[#F5F2FA] sm:text-3xl lg:text-4xl">
                A digital menu for browsing food and drinks.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#AAA2B8] sm:text-base sm:leading-8">
                The Reignvella website presents food and drink selections in a
                branded, single-page menu, with an order drawer and a handoff
                to WhatsApp.
              </p>
            </div>

            <div className="border-y border-[#242035] py-5 lg:mb-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAA2B8]">
                Project links
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4">
                <a
                  href={reignvellaProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
                >
                  Live website <ArrowIcon />
                </a>
                <a
                  href={reignvellaProject.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
                >
                  GitHub repository <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="01"
            eyebrow="Project overview"
            title="A web-based menu for Reignvella Suites & Apartments."
          />
          <div>
            <p className="max-w-3xl text-base leading-7 text-[#AAA2B8] sm:text-lg sm:leading-8">
              The public project describes a digital menu that lets visitors
              explore the establishment&apos;s food and drinks. The live page
              brings menu browsing and a WhatsApp ordering handoff into one
              responsive interface.
            </p>
            <div className="mt-8 grid gap-0 border-y border-[#242035] sm:grid-cols-3 sm:divide-x sm:divide-[#242035]">
              {orderSteps.map((step, index) => (
                <article
                  key={step.number}
                  className={`grid grid-cols-[44px_minmax(0,1fr)] gap-4 py-5 ${
                    index > 0 ? "border-t border-[#242035] sm:border-t-0" : ""
                  } ${index > 0 ? "sm:px-5" : "sm:pr-5"} ${
                    index === 2 ? "sm:pr-0" : ""
                  }`}
                >
                  <span className="font-mono text-xs text-[#C4A7FF]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-[#F5F2FA]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#AAA2B8]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="02"
            eyebrow="Menu experience"
            title="Food and drink browsing in one page."
            description="The live menu uses section tabs and category filters to organize its listings."
          />
          <div className="mt-8 grid gap-4 border-y border-[#242035] py-5 sm:grid-cols-2 sm:gap-8">
            <p className="text-sm leading-6 text-[#AAA2B8]">
              Visitors can switch between Foods and Drinks. Each section
              presents an All option and category buttons, such as Rice Dishes,
              Native Soups, Beer, or Soft Drinks.
            </p>
            <p className="text-sm leading-6 text-[#AAA2B8]">
              Menu cards show item names, categories, available descriptions,
              prices, and food or drink imagery. The source does not implement
              search or sorting controls.
            </p>
          </div>

          <figure className="mt-10 grid gap-6 border-b border-[#242035] pb-10 md:grid-cols-[minmax(240px,0.7fr)_1.3fr] md:items-center md:gap-12">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[360px] overflow-hidden border border-[#242035] bg-[#12101D]">
              <Image
                src="/images/projects/reignvella/hero-section.webp"
                alt="Original food-service image used as the live menu site's hero background."
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover"
              />
            </div>
            <figcaption>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF]">
                Original project asset
              </p>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.04em] text-[#F5F2FA] sm:text-3xl">
                Hero artwork from the live menu
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#AAA2B8]">
                The source repository contains this image as the website&apos;s
                hero background, but does not include captured interface
                screenshots. This is the original artwork, not a screenshot.
              </p>
              <a
                href={reignvellaProject.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-10 items-center gap-2 text-xs text-[#C4A7FF] transition-colors hover:text-[#F5F2FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
              >
                View source repository <ArrowIcon />
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="03"
            eyebrow="Order handoff"
            title="An order drawer that continues in WhatsApp."
          />
          <div>
            <p className="max-w-3xl text-base leading-7 text-[#AAA2B8] sm:text-lg sm:leading-8">
              Adding a menu item updates the in-page order drawer. Visitors can
              increase or decrease quantities, remove items, and review an
              estimated total before continuing.
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#AAA2B8]">
              The WhatsApp action builds a message containing the selected
              items and estimated total, then opens the conversation so the
              visitor can provide suite details and continue the order.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="04"
            eyebrow="Technical implementation"
            title="A lightweight, browser-rendered menu."
            description="Implementation details are based on the public source files."
          />
          <div>
            <ul
              aria-label="Technologies used"
              className="flex flex-wrap gap-2"
            >
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="border border-[#242035] bg-[#12101D] px-3 py-2 text-xs text-[#F5F2FA]"
                >
                  {technology}
                </li>
              ))}
            </ul>
            <div className="mt-8 divide-y divide-[#242035] border-y border-[#242035]">
              {implementationNotes.map((note, index) => (
                <article
                  key={note.title}
                  className="grid gap-2 py-5 sm:grid-cols-[minmax(160px,0.65fr)_1fr] sm:gap-8"
                >
                  <h3 className="text-sm font-medium text-[#F5F2FA]">
                    <span className="mr-3 font-mono text-[10px] text-[#C4A7FF]">
                      0{index + 1}
                    </span>
                    {note.title}
                  </h3>
                  <p className="text-sm leading-6 text-[#AAA2B8]">
                    {note.description}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-6 text-[#AAA2B8]">
              The live site uses a forest-green, warm-neutral, and yellow
              palette, with Fraunces headings and DM Sans body text.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#12101D] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF]">
            05 / Scope and limitations
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#F5F2FA] sm:text-base">
            The public implementation has no connected ordering backend or
            payment processing. The order is held in browser memory and is
            handed off to WhatsApp; refreshing the page starts with an empty
            order.
          </p>
          <p className="mt-4 max-w-4xl text-sm leading-6 text-[#AAA2B8]">
            Menu content is defined in the client-side source. The website
            does not provide an account system or an in-page order confirmation
            flow.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <nav
          aria-label="Case study navigation"
          className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-[#242035] pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
          >
            <ArrowIcon direction="left" />
            Return to selected work
          </Link>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href={reignvellaProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
            >
              Visit live website <ArrowIcon />
            </a>
            <a
              href={reignvellaProject.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
            >
              GitHub repository <ArrowIcon />
            </a>
          </div>
        </nav>
      </section>
    </main>
  );
}
