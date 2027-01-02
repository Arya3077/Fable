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

const ELEVEN_PERKS = [
  { months: "1", tier: "Creator", who: "Every participant", value: "$22", sub: "value per month · 131K credits", all: true },
  { months: "3", tier: "Pro", who: "Winning team", value: "$297", sub: "value each · 600K credits/mo", all: false },
  { months: "3", tier: "Scale", who: "Best built with ElevenLabs", value: "$897", sub: "value each · 1.8M credits/mo", all: false },
] as const;

const SOLARI_PERKS = [
  { value: "$15", who: "Every participant", sub: "Solari credits, while they last" },
  { value: "$100", who: "Winning team", sub: "Solari credits per member" },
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
        <div
          data-scroll-rise
          data-scroll-y="56"
          className="w-full grid grid-cols-1 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] gap-0 sm:gap-x-2 sm:gap-y-6 [&>*:nth-child(3)]:mt-6 sm:[&>*:nth-child(3)]:mt-0"
        >
          <a href="https://elevenlabs.io" data-umami-event="sponsor-elevenlabs" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-[22px] sm:rounded-[28px] max-sm:rounded-b-none bg-[#f7f7f7] px-6 py-6 sm:py-8 shadow-[0_24px_60px_rgba(20,33,95,0.18)] transition-transform duration-200 hover:-translate-y-1">
            <img src="/elevenlabs-logo-black.png" alt="ElevenLabs" className="w-[200px] sm:w-[78%] max-w-[260px] h-auto" />
          </a>
          <ul className="rounded-[22px] sm:rounded-[28px] max-sm:rounded-t-none bg-[#efefef] px-6 sm:px-8 py-3 sm:py-4 flex flex-col divide-y divide-[#2551f2]/15 shadow-[0_24px_60px_rgba(20,33,95,0.18)]">
            {ELEVEN_PERKS.map((k) => (
              <li key={k.tier} className={`py-3 flex items-center gap-4 sm:gap-6 ${k.all ? "bg-white/70 rounded-2xl -mx-3 sm:-mx-4 px-3 sm:px-4 my-1 border-transparent" : ""}`}>
                <div className="shrink-0 w-[68px] sm:w-[84px] font-space text-[#2551f2] leading-none tracking-[-0.06em]">
                  <span className="text-5xl sm:text-6xl">{k.months}</span>
                  <span className="text-sm sm:text-base tracking-normal ml-1">mo</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-space text-[#2551f2] text-lg sm:text-xl leading-tight tracking-[-0.02em]">
                    {k.tier} tier
                  </p>
                  <p className="font-crimson-text text-[#454545] text-sm sm:text-base">{k.who}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-space text-[#2551f2] text-2xl sm:text-4xl leading-none tracking-[-0.05em]">{k.value}</p>
                  <p className="font-space text-[#2551f2]/70 text-[10px] sm:text-xs mt-1">
                    {k.sub.split(" · ")[0]}
                    <span className="hidden sm:inline"> · {k.sub.split(" · ")[1]}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <a href="https://n8n.io" data-umami-event="sponsor-n8n" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-[22px] sm:rounded-[28px] max-sm:rounded-b-none bg-[#eaf1ff] px-6 py-6 sm:py-8 shadow-[0_24px_60px_rgba(20,33,95,0.18)] transition-transform duration-200 hover:-translate-y-1">
            <img src="/n8n-logo-black.svg" alt="n8n" className="w-[150px] sm:w-[62%] max-w-[190px] h-auto" />
          </a>
          <div className="rounded-[22px] sm:rounded-[28px] max-sm:rounded-t-none bg-[#d9e7ff] px-6 sm:px-8 py-6 flex items-center gap-5 shadow-[0_24px_60px_rgba(20,33,95,0.18)]">
            <span className="font-space text-[#2551f2] text-6xl sm:text-7xl leading-none tracking-[-0.06em]">
              1<span className="text-sm sm:text-base tracking-normal ml-1">mo</span>
            </span>
            <div>
              <p className="font-space text-[#2551f2] text-lg sm:text-xl leading-tight tracking-[-0.02em]">
                n8n Cloud Pro
              </p>
              <p className="font-crimson-text text-[#454545] text-sm sm:text-base">
                Free licenses for participants, while they last.
              </p>
            </div>
            <div className="ml-auto text-right shrink-0">
              <p className="font-space text-[#2551f2] text-2xl sm:text-4xl leading-none tracking-[-0.05em]">$60</p>
              <p className="font-space text-[#2551f2]/70 text-[10px] sm:text-xs mt-1">value each</p>
            </div>
          </div>
          <a href="https://www.getsolari.com/" data-umami-event="sponsor-solari" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-[22px] sm:rounded-[28px] max-sm:rounded-b-none bg-[#fbfff0] px-6 py-6 sm:py-8 shadow-[0_24px_60px_rgba(20,33,95,0.18)] max-sm:mt-6 sm:mt-0 transition-transform duration-200 hover:-translate-y-1">
            <img src="/assets/Solari-logo-full.svg" alt="Solari" className="w-[170px] sm:w-[70%] max-w-[220px] h-auto" />
          </a>
          <ul className="rounded-[22px] sm:rounded-[28px] max-sm:rounded-t-none bg-[#f0ffc9] px-6 sm:px-8 py-3 sm:py-4 flex flex-col divide-y divide-[#2551f2]/15 shadow-[0_24px_60px_rgba(20,33,95,0.18)]">
            {SOLARI_PERKS.map((k) => (
              <li key={k.who} className="py-3 flex items-center gap-4 sm:gap-6">
                <p className="shrink-0 w-[92px] sm:w-[120px] font-space text-[#2551f2] text-4xl sm:text-5xl leading-none tracking-[-0.06em]">{k.value}</p>
                <div className="flex-1 min-w-0">
                  <p className="font-space text-[#2551f2] text-lg sm:text-xl leading-tight tracking-[-0.02em]">{k.who}</p>
                  <p className="font-crimson-text text-[#454545] text-sm sm:text-base">{k.sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="https://www.sandcovery.com/" data-umami-event="sponsor-sandcovery"
          target="_blank"
          rel="noopener noreferrer"
          className="-mt-2 sm:-mt-4 flex items-center gap-3 rounded-[18px] sm:rounded-full bg-[#fff6ff] px-5 py-3 shadow-[0_16px_40px_rgba(20,33,95,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <img src="/sandcovery-logo.svg" alt="" aria-hidden="true" className="size-8 shrink-0" />
          <p className="font-crimson-text text-[#454545] text-sm sm:text-base leading-snug">
            Also supported by <span className="font-semibold text-[#2551f2]">Sandcovery</span>, with 1,500 core-hours of CPU sandbox time for every team.
          </p>
        </a>
      </div>
    </section>
  );
}
