const socialProfiles = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/oluwashina-olamoyegun-2007ba1a4",
  },
  {
    name: "Behance",
    icon: "behance",
    url: "https://www.behance.net/olamoyeoluwash",
  },
];

export default function SocialLinks({
  className = "",
}: {
  className?: string;
}) {
  return (
    <nav
      aria-label="Social profiles"
      className={`flex items-center gap-x-4 gap-y-2 ${className}`}
    >
      {socialProfiles.map((profile) => (
        <a
          key={profile.name}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${profile.name} profile (opens in a new tab)`}
          className="inline-flex min-h-9 items-center gap-2 text-xs text-[#AAA2B8] transition-colors hover:text-[#C4A7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A7FF]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
          >
            {profile.icon === "linkedin" ? (
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.42v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72c0-.95-.79-1.72-1.77-1.72Z" />
            ) : (
              <path d="M22 7h-7V5h7v2zm1.72 10.2c-.44 1.3-2.08 3.39-5.85 3.39-3.78 0-6.84-2.12-6.84-7.15 0-5.04 2.86-7.59 6.72-7.59 3.86 0 6.2 2.22 6.2 6.55 0 .42-.03.88-.07 1.34h-9.03c.15 2.02 1.19 3.11 3.17 3.11 1.98 0 2.4-.84 2.53-1.29h3.17zm-8.8-5.75h5.65c-.07-1.81-1.2-2.6-2.76-2.6-1.57 0-2.7.79-2.9 2.6zM0 5h8.43c3.4 0 5.21 1.6 5.21 4.47 0 1.56-.7 2.66-1.85 3.23 1.71.63 2.62 2.08 2.62 4.13 0 3.13-2.08 5.17-5.62 5.17H0V5zm3.57 7.03h4.5c1.4 0 2.2-.68 2.2-1.9 0-1.22-.8-1.9-2.2-1.9h-4.5v3.8zm0 6.9h4.74c1.52 0 2.4-.8 2.4-2.17 0-1.37-.88-2.15-2.4-2.15H3.57v4.32Z" />
            )}
          </svg>
          {profile.name}
        </a>
      ))}
    </nav>
  );
}
