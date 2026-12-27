const PRIZES = [
  {
    amount: "25K",
    place: "1st place",
    desc: "The grand prize for the team that turns their idea into reality best.",
    tag: "Winner",
    row: "bg-[#2551f2] text-[#ebebeb]",
    desc_c: "text-[#ebebeb]/75",
    tag_c: "bg-white/15 border-white/25 text-[#ebebeb]",
    rule: "bg-white/25",
  },
  {
    amount: "15K",
    place: "2nd place",
    desc: "For the team that came a whisker away from the top spot.",
    tag: "Runner-up",
    row: "bg-[#f8afff] text-[#66002e]",
    desc_c: "text-[#66002e]/70",
    tag_c: "bg-white/50 border-[#66002e]/15 text-[#66002e]",
    rule: "bg-[#66002e]/20",
  },
  {
    amount: "10K",
    place: "3rd place",
    desc: "Rewarding the team that built something worth bragging about.",
    tag: "Podium",
    row: "bg-[#ebebeb] text-[#2551f2]",
    desc_c: "text-[#2551f2]/70",
    tag_c: "bg-[#eaffab]/60 border-[#2551f2]/15 text-[#2551f2]",
    rule: "bg-[#2551f2]/20",
  },
] as const;

export function PrizeSection() {
  return (
    <section
      id="prizes"
      className="relative w-full overflow-hidden bg-[#ebebeb] px-4 sm:px-12 lg:px-20 py-32 sm:py-48"
    >
      {/* Photo background */}
      <img
        src="/assets/prize-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 size-full object-cover object-center [image-rendering:pixelated]"
      />


      <div className="relative z-10 max-w-[1000px] w-full mx-auto flex flex-col items-center gap-8 sm:gap-12">
        <header className="text-center bg-[#ebebeb] rounded-[22px] sm:rounded-[28px] px-8 sm:px-14 py-5 sm:py-7 shadow-[0_24px_60px_rgba(20,33,95,0.25)]">
          <h2
            data-scroll-rise
            data-scroll-y="40"
            className="font-space font-normal text-[#2551f2] text-5xl sm:text-7xl xl:text-[84px] leading-[1.04] tracking-[-0.05em]"
          >
            Prize pool
          </h2>
          <p
            data-scroll-rise
            data-scroll-y="28"
            className="font-crimson-text text-[#454545] text-base sm:text-xl mt-2"
          >
            ₹50,000 INR, shared between the three best teams.
          </p>
        </header>

        <div
          data-scroll-rise
          data-scroll-y="56"
          data-scroll-scale="0.96"
          className="w-full overflow-hidden rounded-[22px] sm:rounded-[28px] shadow-[0_24px_60px_rgba(20,33,95,0.25)]"
        >
          {PRIZES.map((p) => (
            <div
              key={p.place}
              className={`${p.row} flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 px-6 sm:px-10 py-6 sm:py-9`}
            >
              <div className="sm:w-[300px] shrink-0 font-space leading-none tracking-[-0.05em] text-6xl sm:text-8xl">
                ₹{p.amount}
              </div>
              <div className={`hidden sm:block w-px self-stretch ${p.rule}`} />
              <div className="flex-1 min-w-0">
                <p className="font-space text-sm sm:text-base uppercase tracking-[0.18em] opacity-70">
                  {p.place}
                </p>
                <p className={`font-crimson-text text-base sm:text-lg leading-snug mt-1 ${p.desc_c}`}>
                  {p.desc}
                </p>
              </div>
              <span
                className={`${p.tag_c} self-start sm:self-center shrink-0 rounded-full border px-5 py-2 font-space text-sm sm:text-base`}
              >
                {p.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
