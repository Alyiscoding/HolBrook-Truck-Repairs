const socialProfiles = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61579156440738",
    icon: <path d="M14 22v-9h3l.5-3H14V8c0-1 .3-2 2-2h2V3.3c-.8-.2-1.7-.3-2.6-.3C12.7 3 11 4.6 11 7.6V10H8v3h3v9z" fill="currentColor" />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/holbrooktruckrepair/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@holbrooktruck",
    icon: <path d="M16.6 5.8A5.2 5.2 0 0 1 15.3 2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.8a8.6 8.6 0 0 0 5 1.6V7a5.2 5.2 0 0 1-3.7-1.2Z" fill="currentColor" />,
  },
];

const socialIconClass = "inline-flex size-11 items-center justify-center rounded-sm border border-outline-dark bg-surface-dark-elevated";

export function SocialLinks() {
  return (
    <ul aria-label="Social media" className="flex flex-wrap items-center gap-3">
      {socialProfiles.map(({ name, href, icon }) => {
        const svg = <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">{icon}</svg>;

        return (
          <li key={name}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className={`${socialIconClass} text-on-surface-dark transition-colors hover:bg-surface hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface-dark`}
              >
                {svg}
              </a>
            ) : (
              <span className={`${socialIconClass} text-on-dark-muted`}>
                {svg}
                <span className="sr-only">{name} link unavailable</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function WhatsAppLink({ className }: { className: string }) {
  return (
    <a
      href="https://wa.me/19289850287"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`items-center justify-center bg-linear-to-tr from-[#1caa22] via-[#39d649] to-[#61ff77] text-white transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
        <path d="M12 2a9.9 9.9 0 0 0-8.6 14.8L2 22l5.3-1.4A9.9 9.9 0 1 0 12 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.8-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.2-.2 0-.4.1-.5l.5-.6c.1-.2.2-.3.1-.5L9.5 8c-.2-.4-.3-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2 0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.7 1.9.8 2.5.6 3 .5.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.2Z" />
      </svg>
    </a>
  );
}
