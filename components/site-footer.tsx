import Link from "next/link";
import ArrowIcon from "@/components/arrow-icon";
import { identity } from "@/lib/identity";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#242035] bg-[#08070D]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 text-xs text-[#AAA2B8] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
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
        <p>Front-end portfolio / UI/UX and Product Design perspective</p>
        <a
          href={identity.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${identity.alias} on GitHub (opens in a new tab)`}
          className="w-fit transition-colors hover:text-[#C4A7FF]"
        >
          GitHub <ArrowIcon />
        </a>
      </div>
    </footer>
  );
}
