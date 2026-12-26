import { BackToTopFlower } from "@/components/sections/BackToTopFlower";
import { FooterMeadow } from "@/components/sections/FooterMeadow";
const CONTACT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/fable.hack/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Mail",
    href: "mailto:mulearncemofficial@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 7 10 6 10-6" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mulearn-cem/home/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="relative w-full bg-[#2551f2] overflow-hidden pt-8 sm:pt-10">
      <div className="max-w-[1520px] w-full mx-auto px-5 sm:px-12 lg:px-20">
        {/* Tagline + contact icons, with the back-to-top flower */}
        <div className="flex items-start justify-between gap-4 sm:gap-6">
          <div className="min-w-0 flex-1">
            <p className="hidden sm:block font-crimson-pro font-normal text-[#92b6ff] text-base sm:text-lg">
              Chapter 01 — a 24-hour hackathon by μLearn CEM | Sathwa’27
            </p>
            <div className="flex flex-nowrap items-center gap-4 sm:gap-5 mt-1 sm:mt-6">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="size-5 sm:size-6 text-[#ebebeb] hover:text-[#eaffab] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eaffab] rounded-sm [&_svg]:size-full"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          <BackToTopFlower />
        </div>

        {/* Giant wordmark, with the footer text lined up to the F's left edge and the e's right edge */}
        <div className="[container-type:inline-size]">
          <div className="pt-[4cqw]">
            <div className="mx-auto w-fit">
              <h2
                aria-label="Fable"
                className="font-space font-semibold text-[#ebebeb] text-[35.6cqw] leading-[0.78] tracking-[-0.06em] select-none whitespace-nowrap"
              >
                Fable
              </h2>
              <div className="pl-[2.3cqw] -mr-[0.8cqw] pt-4 sm:pt-6 pb-8 sm:pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6">
                <p className="font-space text-[#ebebeb]/70 text-[11px] sm:text-xs tracking-[0.06em]">
                  © 2026 Fable: Chapter 01 · μLearn CEM | Sathwa’27
                </p>
                <p className="hidden sm:block font-space text-[#ebebeb]/50 text-[11px] sm:text-xs tracking-[0.06em]">
                  grown with pixels &amp; too much caffeine
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pixel meadow, full-bleed and pinned to the very bottom of the footer */}
      <FooterMeadow />
    </footer>
  );
}
