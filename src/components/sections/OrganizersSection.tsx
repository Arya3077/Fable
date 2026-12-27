import { Phone } from "lucide-react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import flower1 from "@/data/pixel-blooms/flower-1.json";
import flower2 from "@/data/pixel-blooms/flower-2.json";
import flower3 from "@/data/pixel-blooms/flower-3.json";

const ORGANIZERS = [
  {
    name: "Aswin V Sivan",
    phone: "8075334794",
    bloom: flower1 as PixelBloomData,
    tile: "bg-[#f8afff]",
    tilt: "sm:-rotate-2 sm:mt-[15px]",
    rope: "sm:h-8",
  },
  {
    name: "Arya Shibhu",
    phone: "8848619982",
    bloom: flower2 as PixelBloomData,
    tile: "bg-[#eaffab]",
    tilt: "sm:rotate-1 sm:mt-[23px]",
    rope: "sm:h-24",
  },
  {
    name: "Naveen S",
    phone: "6282475743",
    bloom: flower3 as PixelBloomData,
    tile: "bg-[#92b6ff]",
    tilt: "sm:-rotate-1 sm:mt-[15px]",
    rope: "sm:h-14",
  },
] as const;

export function OrganizersSection() {
  return (
    <section
      id="organizers"
      className="relative w-full bg-[#ebebeb] px-5 sm:px-12 lg:px-20 pt-16 sm:pt-28 pb-16 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-[1100px] w-full mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            data-scroll-rise
            data-scroll-y="40"
            className="font-space font-normal text-black text-4xl min-[400px]:text-5xl sm:text-7xl leading-[1.04] tracking-[-0.05em]"
          >
            Need help?
            <br />
            <span className="text-[#2551f2]">Get in touch.</span>
          </h2>
          <p
            data-scroll-rise
            data-scroll-y="28"
            className="font-crimson-text text-[#5c5c5c] text-base sm:text-lg max-w-[340px]"
          >
            Questions about Fable: Chapter 01? Call or WhatsApp any of the organizers below.
          </p>
        </header>

        <div className="relative mt-10 sm:mt-16">
          {/* The wire the cards hang from */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="hidden sm:block absolute top-0 left-0 w-full h-10"
          >
            <path
              d="M0 6 Q500 40 1000 6"
              fill="none"
              stroke="#9a9a9a"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ul className="relative grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 pt-0">
            {ORGANIZERS.map((o, i) => (
              <li
                key={o.name}
                data-scroll-rise
                data-scroll-y="48"
                data-scroll-scale="0.96"
                className={`flex flex-col items-center ${o.tilt}`}
              >
                {/* rope + clip */}
                <div className="flex flex-col items-center">
                  <div className={`w-px h-5 ${o.rope} bg-[#9a9a9a]`} />
                  <div className="size-3 -mt-px rounded-full bg-[#2551f2]" />
                </div>
                <div className="w-full max-w-[300px] sm:max-w-none origin-top rounded-[24px] bg-white p-3 sm:p-4 shadow-[0_14px_40px_rgba(20,33,95,0.14)] transition-transform duration-300 sm:hover:rotate-0 sm:hover:-translate-y-1">
                  <div className="flex items-center justify-between font-space text-[10px] tracking-[0.15em] text-[#8a8a8a] uppercase px-1 pb-2">
                    <span>Contact</span>
                    <span>#0{i + 1}</span>
                  </div>
                  <div className={`${o.tile} rounded-[16px] aspect-[5/4] flex items-end justify-center pt-4`}>
                    <PixelBloom data={o.bloom} className="h-[88%] w-auto" />
                  </div>
                  <div className="px-1 pt-3">
                    <p className="font-space text-black text-xl sm:text-2xl tracking-[-0.03em] leading-tight">
                      {o.name}
                    </p>
                    <p className="font-crimson-pro text-[#7f7f7f] text-sm sm:text-base">Core team</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#e3e3e3] flex items-center justify-between px-1">
                    <a
                      href={`tel:+91${o.phone}`}
                      className="font-space text-sm sm:text-base text-[#2551f2] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2551f2] rounded-sm"
                    >
                      {o.phone}
                    </a>
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/91${o.phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${o.name}`}
                        className="grid size-8 place-items-center rounded-full bg-[#25d366] text-white hover:bg-[#1fb957] transition-colors"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.21 4.24-9.45 9.46-9.45a9.4 9.4 0 0 1 6.68 2.77 9.4 9.4 0 0 1 2.76 6.69c0 5.21-4.24 9.45-9.42 9.45zM20.52 3.45A11.35 11.35 0 0 0 12.05 0C5.78 0 .67 5.1.67 11.38c0 2 .52 3.96 1.52 5.69L.57 23.5l6.58-1.73a11.37 11.37 0 0 0 5.4 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.32-8.05z" />
                        </svg>
                      </a>
                      <a
                        href={`tel:+91${o.phone}`}
                        aria-label={`Call ${o.name}`}
                        className="grid size-8 place-items-center rounded-full bg-[#2551f2] text-white hover:bg-[#1b41cf] transition-colors"
                      >
                        <Phone className="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
