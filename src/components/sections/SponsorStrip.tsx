export function SponsorStrip() {
  return (
    <div className="sm:hidden w-full bg-[#2551f2] px-6 py-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
      <p className="font-crimson-text text-[#ebebeb]/75 text-base sm:text-lg">Partners</p>
      <a
        href="https://elevenlabs.io" data-umami-event="sponsor-elevenlabs"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity duration-200 hover:opacity-80"
      >
        <img
          src="/elevenlabs-logo-black.png"
          alt="ElevenLabs"
          className="h-[14.4px] w-auto brightness-0 invert"
        />
      </a>
      <a
        href="https://n8n.io" data-umami-event="sponsor-n8n"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity duration-200 hover:opacity-80"
      >
        <img
          src="/n8n-logo-black.svg"
          alt="n8n"
          className="h-[14.4px] w-auto brightness-0 invert"
        />
      </a>
    </div>
  );
}
