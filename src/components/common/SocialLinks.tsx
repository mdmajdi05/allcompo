import type { ReactNode } from "react";

export interface SocialLinkItem {
  id: "whatsapp" | "facebook" | "instagram" | "twitter" | "linkedin";
  label: string;
  href: string;
}

/**
 * Central list of AllCompo social channels.
 * Update any href here when live company social handles are ready.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/18005550194",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597557283904",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/allcompo.1/",
  },
  {
    id: "twitter",
    label: "Twitter",
    href: "https://x.com/AllCompo1",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/allcompo/home/?viewAsMember=true",
  },
];

function SocialIcon({ id }: { id: SocialLinkItem["id"] }): ReactNode {
  if (id === "whatsapp") {
    return (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 20l1.3-3.9A8.5 8.5 0 1 1 8 19.3L3 20Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-1.1a.6.6 0 0 1 .7-.1l1.6.7a.6.6 0 0 1 .3.7c-.2 1-.9 1.6-2 1.7-3 .2-6.5-3.3-6.3-6.3.1-1.1.7-1.8 1.7-2a.6.6 0 0 1 .7.3l.7 1.6a.6.6 0 0 1-.1.7l-1.1.8Z"
        />
      </svg>
    );
  }

  if (id === "facebook") {
    return (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3Z"
        />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (id === "twitter") {
    return (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2V9Z"
      />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label="Social media">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#244e85] bg-[#0f2c52] text-[#cbd5e1] transition-all hover:border-[#38bdf8] hover:bg-[#1d4ed8] hover:text-white"
        >
          <SocialIcon id={item.id} />
        </a>
      ))}
    </div>
  );
}
