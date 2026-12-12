import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-[#2551f2] overflow-hidden flex flex-col justify-center items-center px-6 pt-28 pb-24"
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
        className="hidden sm:block absolute -top-16 -right-12 md:-top-20 md:-right-14 lg:-top-24 lg:-right-16 w-[260px] h-[296px] md:w-[330px] md:h-[376px] lg:w-[410px] lg:h-[468px] pointer-events-none select-none"
      >
        <img
          alt=""
          src="/assets/hero-flower.svg"
          className="size-full object-contain"
        />
      </div>

      {/* Scattered leaf accents below corner flower */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-3 lg:right-5 top-[270px] lg:top-[340px] w-[105px] lg:w-[140px] h-auto pointer-events-none select-none"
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
        className="hidden sm:block absolute bottom-0 left-0 w-[230px] h-[280px] md:w-[285px] md:h-[346px] lg:w-[335px] lg:h-[407px] pointer-events-none select-none"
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
      <div className="relative z-10 w-fit max-w-full mx-auto flex flex-col items-start">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-2">
          <img
            alt=""
            src="/assets/hero-eyebrow-flower.png"
            className="size-7 sm:size-8 object-contain"
          />
          <p className="font-crimson-pro font-medium text-lg sm:text-xl lg:text-2xl text-white leading-none">
            the space between
          </p>
        </div>

        {/* Title + Vertical Badge */}
        <div className="flex items-stretch gap-3 sm:gap-4">
          {/* Vertical dark pill bar */}
          <div className="bg-[#333333] w-9 sm:w-11 flex items-center justify-center py-5 shrink-0">
            <span className="font-crimson-text text-[#f8f8f8] text-sm sm:text-lg lg:text-xl tracking-wide whitespace-nowrap -rotate-90">
              FABLE: CHAPTER 01
            </span>
          </div>

          {/* IDEA & REALITY + Buttons */}
          <div className="flex flex-col">
            <h1 className="font-space font-bold text-[#f8f8f8] text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight">
              IDEA
            </h1>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 my-2 sm:my-1">
              <span className="font-space font-bold text-[#f8f8f8] text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] mr-1 sm:mr-3">
                &amp;
              </span>

              <a
                href="#about"
                className={cn(
                  buttonVariants(),
                  "h-auto bg-[#333333] hover:bg-[#222222] border border-dashed border-[#cfcfcf] rounded-none text-[#ebeaea] font-space font-normal text-base sm:text-xl lg:text-2xl px-5 sm:px-8 py-3 sm:py-4"
                )}
              >
                REGISTER
              </a>

              <a
                href="#tracks"
                className={cn(
                  buttonVariants(),
                  "h-auto bg-[#e5e5e5] hover:bg-white border border-[#2e2e2e] rounded-[16px] text-[#2552f2] font-space font-normal text-base sm:text-xl lg:text-2xl px-6 sm:px-9 py-3 sm:py-4"
                )}
              >
                Explore
              </a>
            </div>

            <div className="font-space font-bold text-[#f8f8f8] text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight">
              REALITY
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right Partner Logos */}
      <div className="relative z-10 mt-14 sm:mt-0 sm:absolute sm:bottom-8 sm:right-10 flex items-end gap-6 sm:gap-8">
        <div className="flex flex-col items-center">
          <img
            alt="CE Muttathara Emblem"
            src="/assets/ce-muttathara-emblem.png"
            className="h-11 sm:h-14 w-auto object-contain"
          />
          <span className="font-jakarta text-white text-[10px] sm:text-xs tracking-wide mt-1">
            CE MUTTATHARA
          </span>
        </div>

        <div className="flex flex-col items-end pb-1">
          <img
            alt="μLearn CEM"
            src="/assets/mulearn-cem.svg"
            className="h-10 sm:h-10 w-auto"
          />
         
        </div>
      </div>
    </section>
  );
}
