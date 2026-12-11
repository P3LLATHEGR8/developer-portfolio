import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import SectionHeading from "@/components/section-heading";

export const metadata: Metadata = {
  title: "ATELIER Case Study",
  description:
    "A front-end fashion e-commerce demonstration focused on editorial product discovery, a persistent shopping bag, and a straightforward checkout journey.",
};

const screenshots = [
  {
    number: "01",
    title: "Homepage",
    file: "homepage.png",
    width: 1600,
    height: 777,
    alt: "ATELIER storefront homepage with editorial fashion hero, navigation, and collection call to action.",
    description:
      "The storefront opens with an editorial hero and a direct route into the collection.",
    layout: "md:col-span-12",
  },
  {
    number: "02",
    title: "Collection",
    file: "collection.png",
    width: 1600,
    height: 773,
    alt: "ATELIER collection page showing category filters, search, sorting, and product cards.",
    description:
      "Search, category filters, and sorting sit alongside the product grid to support browsing.",
    layout: "md:col-span-7",
  },
  {
    number: "03",
    title: "Product details",
    file: "product-detail.png",
    width: 1600,
    height: 781,
    alt: "ATELIER product detail page with product image, size selection, quantity controls, and add-to-bag button.",
    description:
      "Product information, size selection, quantity controls, and the add-to-bag action share one view.",
    layout: "md:col-span-5",
  },
  {
    number: "04",
    title: "Shopping bag",
    file: "shopping-bag.png",
    width: 1600,
    height: 777,
    alt: "ATELIER shopping bag drawer listing selected products, quantities, remove actions, subtotal, and checkout button.",
    description:
      "The bag drawer keeps selected items, quantity controls, removal, and subtotal in view.",
    layout: "md:col-span-5",
  },
  {
    number: "05",
    title: "Checkout",
    file: "checkout-form.png",
    width: 1600,
    height: 775,
    alt: "ATELIER checkout page with customer and delivery forms beside an order summary.",
    description:
      "The demonstration checkout pairs customer and delivery forms with a clear order summary.",
    layout: "md:col-span-7",
  },
];

const projectStages = [
  {
    number: "01",
    title: "Product discovery",
    description:
      "A searchable, filterable collection makes it possible to browse the available sample products.",
  },
  {
    number: "02",
    title: "Product selection",
    description:
      "Product pages present details and let visitors choose available options and quantities.",
  },
  {
    number: "03",
    title: "Shopping bag",
    description:
      "Selected items can be reviewed, adjusted, or removed before continuing.",
  },
  {
    number: "04",
    title: "Checkout flow",
    description:
      "A validated demonstration form leads to an order confirmation without processing payment.",
  },
];

const keyFeatures = [
  "Product search with category filtering and sorting.",
  "Product detail pages with size selection and quantity controls.",
  "Shopping cart state with browser localStorage persistence.",
  "Cart drawer with quantity adjustment and item removal.",
  "Checkout form validation and shipping calculation.",
  "Demo order confirmation after checkout submission.",
];

const implementationNotes = [
  {
    title: "Reusable interface components",
    description:
      "Shared interface pieces keep repeated storefront and shopping-bag patterns consistent.",
  },
  {
    title: "Client-side cart state",
    description:
      "Cart actions update the interface in the browser as visitors add, adjust, or remove items.",
  },
  {
    title: "Browser storage",
    description:
      "The cart is persisted with localStorage so the demonstration can restore it on a later visit.",
  },
  {
    title: "Validation and responsive layouts",
    description:
      "Checkout fields are validated in the front end, while page layouts adapt across screen sizes.",
  },
];

const technologies = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "localStorage"];

export default function AtelierCaseStudy() {
  return (
    <main id="main-content">
      <section className="relative isolate overflow-hidden border-b border-[#242035] bg-[#08070D]">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.2)_0%,rgba(196,167,255,0.07)_45%,transparent_72%)] blur-2xl"
        />
        <div aria-hidden="true" className="technical-grid pointer-events-none absolute inset-0 -z-10" />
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
                E-commerce / Front-end Development
              </p>
              <h1 className="mt-5 text-5xl font-medium tracking-[-0.065em] text-[#F5F2FA] sm:text-7xl lg:text-8xl">
                ATELIER
              </h1>
              <p className="mt-6 max-w-2xl text-2xl leading-tight tracking-[-0.04em] text-[#F5F2FA] sm:text-3xl lg:text-4xl">
                An editorial approach to the online shopping experience.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#AAA2B8] sm:text-base sm:leading-8">
                ATELIER is a fashion e-commerce front-end demonstration designed
                around a clean editorial shopping experience, intuitive product
                discovery and a straightforward checkout journey.
              </p>
            </div>

            <div className="border-y border-[#242035] py-5 lg:mb-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAA2B8]">
                Project links
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4">
                <a
                  href="https://atelier-ecommerce-liart.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
                >
                  Live demo <ArrowIcon />
                </a>
                <a
                  href="https://github.com/P3LLATHEGR8/atelier-ecommerce"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
                >
                  GitHub <ArrowIcon />
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#AAA2B8]">
                A front-end project demonstration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="01"
            eyebrow="Project overview"
            title="A storefront from discovery to confirmation."
          />
          <div>
            <p className="max-w-3xl text-base leading-7 text-[#AAA2B8] sm:text-lg sm:leading-8">
              ATELIER brings together the main steps of an online shopping
              journey in a front-end demonstration. Visitors can browse a
              collection, explore product details, manage a shopping bag, and
              complete a sample checkout flow through to order confirmation.
            </p>
            <div className="mt-8 grid gap-0 border-y border-[#242035] sm:grid-cols-2 sm:divide-x sm:divide-[#242035]">
              {projectStages.map((stage, index) => (
                <article
                  key={stage.number}
                  className={`grid grid-cols-[44px_minmax(0,1fr)] gap-4 py-5 ${
                    index > 1 ? "border-t border-[#242035] sm:border-t" : ""
                  } ${index % 2 === 1 ? "sm:pl-6" : "sm:pr-6"}`}
                >
                  <span className="font-mono text-xs text-[#C4A7FF]">
                    {stage.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-[#F5F2FA]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#AAA2B8]">
                      {stage.description}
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
            eyebrow="Visual walkthrough"
            title="A closer look at the shopping flow."
            description="Original interface screenshots from the ATELIER project, shown in journey order."
          />
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-14 lg:mt-14">
            {screenshots.map((screenshot) => (
              <figure key={screenshot.number} className={screenshot.layout}>
                <div className="overflow-hidden border border-[#242035] bg-[#12101D]">
                  <Image
                    src={`/images/projects/atelier/${screenshot.file}`}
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
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#242035] bg-[#0D0B14] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            index="03"
            eyebrow="Key features"
            title="The details behind the journey."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((feature, index) => (
              <li
                key={feature}
                className="min-h-36 border border-[#242035] bg-[#12101D] p-5 sm:p-6"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#C4A7FF]">
                  0{index + 1}
                </span>
                <p className="mt-5 max-w-sm text-sm leading-6 text-[#F5F2FA]">
                  {feature}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            index="04"
            eyebrow="Technical implementation"
            title="A front-end demonstration, built for the browser."
            description="Technologies and implementation notes reflect the project’s demonstrated scope."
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
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4A7FF]">
              Scope and limitations
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#F5F2FA] sm:text-base">
              ATELIER is a front-end demonstration. It does not include a
              production backend, real payment processing or live order
              management.
            </p>
          </div>
          <span className="border border-[#242035] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#AAA2B8]">
            Front-end only
          </span>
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
            Return to portfolio
          </Link>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="https://atelier-ecommerce-liart.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
            >
              Visit live project <ArrowIcon />
            </a>
            <a
              href="https://github.com/P3LLATHEGR8/atelier-ecommerce"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-[#AAA2B8] transition-colors hover:text-[#C4A7FF]"
            >
              GitHub repository <ArrowIcon />
            </a>
            <Link
              href="/#project-slotly"
              className="inline-flex min-h-11 items-center gap-2 border-l border-[#242035] pl-4 text-sm text-[#C4A7FF] transition-colors hover:text-[#F5F2FA] sm:pl-7"
            >
              Next project: SLOTLY <ArrowIcon />
            </Link>
          </div>
        </nav>
      </section>
    </main>
  );
}
