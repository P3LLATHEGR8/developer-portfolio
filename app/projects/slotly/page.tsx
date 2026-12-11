import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "SLOTLY Case Study",
  description:
    "A responsive appointment-booking front-end demonstration, from service discovery through locally saved bookings.",
};

function getSlotlyProject() {
  const project = projects.find((item) => item.name === "SLOTLY");
  if (!project) {
    throw new Error("SLOTLY project data is required for its case study.");
  }
  return project;
}

const slotlyProject = getSlotlyProject();

type WalkthroughScreenshot = {
  number: string;
  title: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  layout: string;
};

function ScreenshotFigure({
  screenshot,
}: {
  screenshot: WalkthroughScreenshot;
}) {
  return (
    <figure className={screenshot.layout}>
      <div className="overflow-hidden border border-[#242035] bg-[#12101D]">
        <Image
          src={`/images/projects/slotly/${screenshot.file}`}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          unoptimized
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-4 grid grid-cols-[44px_minmax(0,1fr)] gap-4 sm:mt-5">
        <span className="pt-1 font-mono text-xs tracking-[0.1em] text-[#C4A7FF]">
          {screenshot.number}
        </span>
        <div>
          <h3 className="text-lg font-medium tracking-[-0.025em] text-[#F5F2FA] sm:text-xl">
            {screenshot.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#AAA2B8]">
            {screenshot.description}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

const discoveryScreenshots: WalkthroughScreenshot[] = [
  {
    number: "01",
    title: "Homepage",
    file: "slotly-homepage.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY homepage with the appointment-booking introduction, primary booking actions, and a visual outline of the booking steps.",
    description:
      "The homepage introduces the sample booking journey and links visitors to service discovery and booking.",
    layout: "md:col-span-12",
  },
  {
    number: "02",
    title: "Service discovery",
    file: "service-discovery.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY service explorer with search, category filters, an active Coaching filter, and a matching service card.",
    description:
      "Search and category filters work together to narrow the sample service list, with a clear-filters action available.",
    layout: "md:col-span-8",
  },
];

const bookingScreenshots: WalkthroughScreenshot[] = [
  {
    number: "03",
    title: "Choose a service",
    file: "slotly-booking-service.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY booking step one showing service options, a selected sample service, and an appointment summary.",
    description:
      "The first step presents the available sample services and updates the appointment summary when one is selected.",
    layout: "md:col-span-7",
  },
  {
    number: "04",
    title: "Choose a provider and time",
    file: "slotly-booking-schedule.png",
    width: 1600,
    height: 773,
    alt: "SLOTLY booking step two showing compatible providers, a selected date, available time choices, and the appointment summary.",
    description:
      "The schedule step combines compatible provider choices with an available date and time selection.",
    layout: "md:col-span-5",
  },
  {
    number: "05",
    title: "Enter customer details",
    file: "slotly-customer-details.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY booking step three with required first name, last name, email address, and phone number fields.",
    description:
      "The final step requests customer contact details. First name, last name, email format, and phone are validated before confirmation.",
    layout: "md:col-span-12",
  },
];

const managementScreenshots: WalkthroughScreenshot[] = [
  {
    number: "06",
    title: "Booking confirmation",
    file: "slotly-confirmation.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY confirmation page showing a locally generated demo reference and saved service, provider, date, and time details.",
    description:
      "A local SL- reference and appointment summary confirm that the demonstration booking was saved in this browser.",
    layout: "md:col-span-7",
  },
  {
    number: "07",
    title: "Upcoming bookings",
    file: "slotly-dashboard-upcoming.png",
    width: 1600,
    height: 777,
    alt: "SLOTLY dashboard listing confirmed sample appointments with their details and cancellation actions.",
    description:
      "The dashboard lists locally saved upcoming appointments and provides a cancellation action for confirmed demo bookings.",
    layout: "md:col-span-5",
  },
  {
    number: "08",
    title: "Cancelled bookings",
    file: "slotly-dashboard-cancelled.png",
    width: 1600,
    height: 775,
    alt: "SLOTLY dashboard showing appointments with cancelled demo status.",
    description:
      "Cancelled appointments remain visible in the dashboard with their updated demo status.",
    layout: "md:col-span-12",
  },
];

const bookingSteps = [
  {
    number: "01",
    title: "Select a service",
    description:
      "Choose one of the sample services to see providers who offer it.",
  },
  {
    number: "02",
    title: "Choose a provider, date, and time",
    description:
      "Select a compatible provider and an available slot from the sample schedule.",
  },
  {
    number: "03",
    title: "Enter customer details",
    description:
      "Provide a first name, last name, email address, and phone number to complete the demo flow.",
  },
];

const implementationNotes = [
  {
    title: "App Router pages",
    description:
      "The homepage, booking flow, reference-based confirmation, and dashboard are separate application routes.",
  },
  {
    title: "Client-side booking state",
    description:
      "Booking selections, availability checks, confirmation, and cancellation are handled in the browser.",
  },
  {
    title: "Browser persistence",
    description:
      "Demo bookings are restored from localStorage in the current browser; they are not synced to an account or service.",
  },
  {
    title: "Validation and responsive UI",
    description:
      "Required customer fields and email format are checked, and the interface adapts across screen sizes.",
  },
];

const technologies = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Next.js App Router",
  "localStorage",
];

export default function SlotlyCaseStudy() {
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
            className="inline-flex min-h-10 items-center gap-2 text-xs text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
          >
            <ArrowIcon direction="left" />
            Back to selected work
          </Link>

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF] sm:text-xs">
                Appointment Booking / Front-end Development
              </p>
              <h1 className="mt-5 text-5xl font-medium tracking-[-0.065em] text-[#F5F2FA] sm:text-7xl lg:text-8xl">
                SLOTLY
              </h1>
              <p className="mt-6 max-w-3xl text-2xl leading-tight tracking-[-0.04em] text-[#F5F2FA] sm:text-3xl lg:text-4xl">
                A structured appointment-booking experience, from discovery to
                confirmation.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#AAA2B8] sm:text-base sm:leading-8">
                SLOTLY is a responsive appointment-booking front-end
                demonstration. Visitors can explore sample services and
                provider summaries, make a sample booking, and manage its saved
                status in this browser.
              </p>
            </div>

            <div className="border-y border-[#242035] py-5 lg:mb-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAA2B8]">
                Project links
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4">
                <a
                  href={slotlyProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
                >
                  Live demo <ArrowIcon />
                </a>
                <a
                  href={slotlyProject.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
                >
                  GitHub repository <ArrowIcon />
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#AAA2B8]">
                A front-end appointment-booking demonstration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="01"
            eyebrow="Overview"
            title="A clear path through a sample appointment."
          />
          <div>
            <p className="max-w-3xl text-base leading-7 text-[#AAA2B8] sm:text-lg sm:leading-8">
              SLOTLY is a responsive front-end demonstration of an appointment
              journey. It brings service discovery, provider selection,
              scheduling, customer details, confirmation, and local booking
              management into one browser experience. It does not create a
              real-world appointment.
            </p>
            <div className="mt-8 grid gap-0 border-y border-[#242035] sm:grid-cols-3 sm:divide-x sm:divide-[#242035]">
              {bookingSteps.map((step, index) => (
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
            eyebrow="Discover"
            title="Explore services and provider summaries."
            description="The homepage leads into searchable services and sample provider cards."
          />
          <div className="mt-8 grid gap-4 border-y border-[#242035] py-5 sm:grid-cols-2 sm:gap-8">
            <p className="text-sm leading-6 text-[#AAA2B8]">
              Service search checks names, categories, and descriptions.
              Category filters can be combined with search, and matching
              results update as visitors type.
            </p>
            <p className="text-sm leading-6 text-[#AAA2B8]">
              Provider summaries show titles, specialties, and sample ratings
              and review counts. The app presents these as cards rather than
              separate provider-detail pages.
            </p>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-14 lg:mt-12">
            {discoveryScreenshots.map((screenshot) => (
              <ScreenshotFigure
                key={screenshot.number}
                screenshot={screenshot}
              />
            ))}
            <aside className="flex flex-col justify-center border border-[#242035] bg-[#12101D] p-6 sm:p-8 md:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C4A7FF]">
                Sample catalog
              </p>
              <p className="mt-4 text-sm leading-6 text-[#AAA2B8]">
                The service list uses Wellness, Beauty, Style, and Coaching
                categories. Service descriptions, prices, provider details,
                ratings, and review counts are demonstration data.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="03"
            eyebrow="Book"
            title="Three steps from service to customer details."
            description="Selections update the appointment summary as the visitor moves through the booking flow."
          />
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-14">
            {bookingScreenshots.map((screenshot) => (
              <ScreenshotFigure
                key={screenshot.number}
                screenshot={screenshot}
              />
            ))}
          </div>
          <p className="mt-8 max-w-3xl border-l border-[#A855F7] pl-4 text-sm leading-6 text-[#AAA2B8]">
            Before a booking is saved, the form requires a first name, last
            name, valid email address, and phone number. The booking details
            are retained only in the current browser.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="04"
            eyebrow="Confirm and manage"
            title="Review a saved demo booking in the browser."
            description="The confirmation and dashboard reflect local demonstration state, not an external scheduling service."
          />
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-14 lg:mt-12">
            {managementScreenshots.map((screenshot) => (
              <ScreenshotFigure
                key={screenshot.number}
                screenshot={screenshot}
              />
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-[#AAA2B8]">
            The confirmation shows a locally generated reference beginning
            with <span className="font-mono text-[#C4A7FF]">SL-</span>. The
            dashboard can show upcoming and cancelled demo bookings; cancelling
            updates the saved browser record.
          </p>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="05"
            eyebrow="Technical implementation"
            title="A browser-based booking demonstration."
            description="Technologies and implementation notes reflect the project’s actual front-end scope."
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
          </div>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#12101D] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF]">
            06 / Scope and limitations
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#F5F2FA] sm:text-base">
            SLOTLY uses sample services, providers, ratings, prices, and
            appointment slots. Booking records are stored in the visitor’s
            browser. There is no production backend or account system, live
            calendar integration, email or SMS notification, or payment
            processing.
          </p>
          <p className="mt-4 max-w-4xl text-sm leading-6 text-[#AAA2B8]">
            Confirming or cancelling a booking changes only its local
            demonstration state; no real appointment is created.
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
            className="inline-flex min-h-11 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
          >
            <ArrowIcon direction="left" />
            Return to selected work
          </Link>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href={slotlyProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
            >
              Visit live project <ArrowIcon />
            </a>
            <a
              href={slotlyProject.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
            >
              GitHub repository <ArrowIcon />
            </a>
          </div>
        </nav>
      </section>
    </main>
  );
}
