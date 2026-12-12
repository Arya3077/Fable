import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-svh w-full bg-[#2551f2] overflow-hidden flex flex-col justify-center items-center px-0 sm:px-6 pt-28 pb-24"
    >
      {/* Tiled pixel grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-20 bg-repeat"
        style={{
          backgroundImage: 'url("/assets/hero-grid-pattern.png")',
          backgroundSize: "50px 50px",
        }}
      />

      {/* Top-right corner magenta pixel-art flower */}
      <div
        aria-hidden="true"
        className="absolute -top-2 -right-3 w-[clamp(158px,48vw,230px)] sm:-top-16 sm:-right-12 sm:w-[260px] sm:h-[296px] md:-top-20 md:-right-14 md:w-[330px] md:h-[376px] lg:-top-24 lg:-right-16 lg:w-[410px] lg:h-[468px] pointer-events-none select-none"
      >
        <img
          alt=""
          src="/assets/hero-flower.svg"
          className="h-auto w-full object-contain sm:size-full"
        />
      </div>

      {/* Scattered leaf accents below corner flower */}
      <div
        aria-hidden="true"
        className="absolute right-1 top-[198px] w-[46px] min-[360px]:top-[calc(min(61.87vw,296.4px)_-_6px)] min-[360px]:w-[54px] sm:right-3 sm:top-[236px] sm:w-[80px] md:top-[270px] md:w-[105px] lg:right-5 lg:top-[340px] lg:w-[140px] pointer-events-none select-none"
      >
        <img
          alt=""
          src="/assets/hero-leaf.svg"
          className="size-full object-contain"
        />
      </div>

      {/* Bottom-left Character Avatar + Vines, Foliage & Head Flowers (aligned to 500x608 ref box) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[135px] h-[164px] min-[360px]:w-[150px] min-[360px]:h-[183px] sm:w-[230px] sm:h-[280px] md:w-[285px] md:h-[346px] lg:w-[335px] lg:h-[407px] pointer-events-none select-none"
      >
        <div className="relative size-full">
          {/* Profile vine behind neck and shoulder */}
          <img
            alt=""
            src="/assets/hero-shoulder-vine.svg"
            className="absolute left-[8%] bottom-0 w-[56%] h-[19.1%] object-contain"
          />
          {/* Bottom-left shoulder grass tufts */}
          <img
            alt=""
            src="/assets/bottom-leaf-hero.svg"
            className="absolute left-[57%] bottom-0 w-[30.8%] h-[19.1%] object-contain"
          />
          {/* Red avatar */}
          <img
            alt=""
            src="/assets/hero-character-avatar.png"
            className="absolute left-[-75.4%] top-0 w-[174.2%] max-w-none h-[111.3%] object-contain"
          />
          {/* Profile vine from flower crown */}
          <img
            alt=""
            src="/assets/hero-vine.svg"
            className="absolute left-0 top-[37.2%] w-[25.2%] h-[51.8%] object-contain"
          />
          {/* Head flowers (pink, red & blue pixel art) */}
          <img
            alt=""
            src="/assets/headflower.svg"
            className="absolute left-[-30%] top-[7.2%] w-[89.6%] max-w-none h-[58.7%] object-contain"
          />
        </div>
      </div>

      {/* Main Hero Lockup */}
      <div className="relative z-10 w-fit max-w-full mx-auto flex flex-col items-start -translate-y-3 sm:translate-y-0">
        {/* Eyebrow */}
        <div className="flex items-center justify-start gap-2.5 mb-2">
          <img
            alt=""
            src="/assets/hero-eyebrow-flower.png"
            className="size-7 sm:size-8 object-contain"
          />
          <p className="font-crimson-pro font-medium text-base sm:text-xl lg:text-2xl text-white leading-none">
            the space between
          </p>
        </div>

        {/* Title + Vertical Badge */}
        <div className="relative flex w-fit items-stretch gap-2.5 min-[360px]:gap-3 sm:gap-4">
          {/* Vertical dark pill bar */}
          <div className="-mb-6 flex w-9 shrink-0 items-center justify-center bg-[#333333] py-5 min-[360px]:w-11 sm:mb-0 sm:w-11">
            <span className="font-crimson-text text-[#f8f8f8] text-[15px] min-[360px]:text-lg sm:text-lg lg:text-xl tracking-wide whitespace-nowrap -rotate-90">
              FABLE: CHAPTER 01
            </span>
          </div>

          {/* IDEA & REALITY + Buttons */}
          <div className="flex flex-col items-start text-left">
            <h1 className="font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight">
              IDEA
            </h1>

            <div className="mt-2.5 mb-2.5 flex flex-wrap items-center justify-start gap-2.5 min-[360px]:gap-3 sm:mt-1 sm:mb-1 sm:flex-nowrap sm:justify-start sm:gap-4">
              <span className="shrink-0 font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl leading-[0.84] sm:mr-3 sm:text-7xl lg:text-[104px]">
                &amp;
              </span>

              <div className="flex flex-wrap items-center justify-start gap-2 min-[360px]:gap-3 sm:gap-4">
                <a
                  href="#about"
                  className={cn(
                    buttonVariants(),
                    "h-auto bg-[#333333] hover:bg-[#222222] border border-dashed border-[#cfcfcf] rounded-none text-[#ebeaea] font-space font-normal text-sm max-[359px]:px-4 max-[359px]:py-2.5 min-[360px]:text-base min-[360px]:px-5 min-[360px]:py-3 sm:text-xl sm:px-8 sm:py-4 lg:text-2xl"
                  )}
                >
                  REGISTER
                </a>

                <a
                  href="#tracks"
                  className={cn(
                    buttonVariants(),
                    "h-auto bg-[#e5e5e5] hover:bg-white border border-[#2e2e2e] rounded-[16px] text-[#2552f2] font-space font-normal text-sm max-[359px]:px-4 max-[359px]:py-2.5 min-[360px]:text-base min-[360px]:px-6 min-[360px]:py-3 sm:text-xl sm:px-9 sm:py-4 lg:text-2xl"
                  )}
                >
                  Explore
                </a>
              </div>
            </div>

            <div className="font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight">
              REALITY
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right Partner Logos */}
      <div className="absolute bottom-3 right-3 z-10 flex items-end gap-2 min-[360px]:gap-4 sm:bottom-8 sm:right-10 sm:gap-8">
        <div className="flex flex-col items-center">
          <img
            alt="CE Muttathara Emblem"
            src="/assets/ce-muttathara-emblem.png"
            className="h-6 min-[360px]:h-8 sm:h-14 w-auto object-contain"
          />
          <span className="font-jakarta text-white text-[7px] min-[360px]:text-[8px] sm:text-xs tracking-wide mt-1">
            CE MUTTATHARA
          </span>
        </div>

        <div className="flex flex-col items-end pb-1">
          <img
            alt="μLearn CEM"
            src="/assets/mulearn-cem.svg"
            className="h-5 min-[360px]:h-7 sm:h-10 w-auto"
          />
        </div>
      </div>
    </section>
  );
}
