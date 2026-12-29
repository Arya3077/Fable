export function SponsorStrip() {
  return (
    <div className="w-full bg-[#2551f2] px-6 py-8 sm:py-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
      <p className="font-crimson-text text-[#ebebeb]/75 text-base sm:text-lg">Partners</p>
      <a
        href="https://elevenlabs.io"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity duration-200 hover:opacity-80"
      >
        <img
          src="/elevenlabs-logo-black.png"
          alt="ElevenLabs"
          className="h-4 sm:h-5 lg:h-6 w-auto brightness-0 invert"
        />
      </a>
      <a
        href="https://n8n.io"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity duration-200 hover:opacity-80"
      >
        <img
          src="/n8n-logo-black.svg"
          alt="n8n"
          className="h-4 sm:h-5 lg:h-6 w-auto brightness-0 invert"
        />
      </a>
    </div>
  );
}
