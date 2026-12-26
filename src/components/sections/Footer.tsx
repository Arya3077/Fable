import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import flower1 from "@/data/pixel-blooms/flower-1.json";
import flower2 from "@/data/pixel-blooms/flower-2.json";
import flower3 from "@/data/pixel-blooms/flower-3.json";
const CONTACT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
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
    href: "mailto:hello@fable.dev",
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
    label: "Twitter",
    href: "https://twitter.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.6 8.6 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.15 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 18.43a12.1 12.1 0 0 0 6.56 1.92c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.37-.01-.55A8.7 8.7 0 0 0 22.46 6Z" />
      </svg>
    ),
  },
] as const;

const GARDEN_FLOWERS = [
  { data: flower1 as PixelBloomData, shift: 6, className: "w-[68px] sm:w-[105px] lg:w-[120px]" },
  { data: flower2 as PixelBloomData, shift: 10, className: "w-[62px] sm:w-[96px] lg:w-[110px]" },
  { data: flower3 as PixelBloomData, shift: 14, className: "w-[56px] sm:w-[88px] lg:w-[100px]" },
] as const;

export function Footer() {
  return (
    <footer className="relative w-full bg-[#2551f2] overflow-hidden px-5 sm:px-12 lg:px-20 pt-14 sm:pt-20 pb-8 sm:pb-10">
      <div className="max-w-[1520px] w-full mx-auto">
        {/* Top accent line + corner flower */}
        <div className="flex items-center gap-6 mb-10 sm:mb-14">
          <div
            data-scroll-line
            data-scroll-origin="left center"
            className="h-[2px] flex-1 bg-[#ebebeb]/40"
          />
          <div
            data-scroll-rise
            data-scroll-y="24"
            data-scroll-scale="0.65"
            data-scroll-origin="center center"
          >
            <img
              alt=""
              src="/assets/corner-flower-blue.png"
              className="size-[22px] motion-safe:animate-[spin_10s_linear_infinite]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 sm:gap-10">
          <div>
            <h2
              data-scroll-rise
              data-scroll-y="44"
              data-scroll-scale="0.96"
              data-scroll-origin="left center"
              className="font-space font-normal text-[#ebebeb] text-5xl min-[400px]:text-6xl sm:text-7xl lg:text-[88px] leading-none tracking-[-0.04em]"
            >
              Fable
            </h2>
            <p
              data-scroll-rise
              data-scroll-y="28"
              className="font-crimson-pro font-normal text-[#92b6ff] text-base sm:text-lg mt-2"
            >
              Chapter 01 — a 24-hour hackathon by μLearn CEM
            </p>

            {/* Contact icons */}
            <div className="flex flex-nowrap items-center gap-4 sm:gap-5 mt-6 sm:mt-8">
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

          {/* 3-flower pixel garden from Fab Tracks */}
          <div
            aria-hidden="true"
            className="flex items-end justify-center sm:justify-end -space-x-2 shrink-0 translate-y-[11px]"
          >
            {GARDEN_FLOWERS.map((flower) => (
              <PixelBloom
                key={flower.shift}
                data={flower.data}
                data-scroll-parallax={flower.shift}
                className={`${flower.className} h-auto`}
              />
            ))}
          </div>
        </div>

        {/* Bottom accent line + copyright */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <div
            data-scroll-line
            data-scroll-origin="left center"
            className="h-[2px] w-full sm:flex-1 bg-[#ebebeb]/40"
          />
          <p className="font-space text-[#ebebeb]/70 text-[11px] sm:text-xs tracking-[0.06em] shrink-0">
            © 2026 Fable: Chapter 01 · μLearn CEM
          </p>
        </div>
      </div>
    </footer>
  );
}
