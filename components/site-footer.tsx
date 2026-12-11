import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import SocialLinks from "@/components/social-links";
import { identity } from "@/lib/identity";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#242035] bg-[#08070D]">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 text-xs text-[#AAA2B8] sm:grid-cols-2 sm:px-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center lg:px-12">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="w-fit font-semibold tracking-[0.04em] text-[#F5F2FA] transition-colors hover:text-[#C4A7FF]"
          >
            {identity.name}
          </Link>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#C4A7FF]">
            {identity.alias}
          </span>
        </div>
        <p className="min-w-0 sm:col-span-2 md:col-span-1 md:justify-self-center">
          Front-end portfolio / UI/UX and Product Design perspective
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2 md:col-span-1 md:justify-self-end">
          <SocialLinks className="flex-wrap" />
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${identity.alias} on GitHub (opens in a new tab)`}
            className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
          >
            GitHub <ArrowIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
