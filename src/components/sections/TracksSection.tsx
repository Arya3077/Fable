"use client";

import { useRef, useState } from "react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import flower1 from "@/data/pixel-blooms/flower-1.json";
import flower2 from "@/data/pixel-blooms/flower-2.json";
import flower3 from "@/data/pixel-blooms/flower-3.json";
import { ArrowUpRight, Sparkles, Trophy, Users, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const TRACKS = [
  {
    title: "AI Pipelines & ML Orchestration",
    tagline: "Build intelligent workflows, agentic systems, and scalable inference pipelines.",
    description:
      "Design end-to-end machine learning pipelines that turn raw, messy data into reliable real-world decisions. From multi-agent orchestration and retrieval-augmented generation to edge inference optimization, push what automated intelligence can ship in 24 hours.",
    prize: "₹25,000 + Compute Credits",
    teamSize: "2–4 Builders",
    focusAreas: [
      "Agentic Workflows",
      "RAG & Vector Search",
      "Model Evaluation",
      "Low-Latency Inference",
    ],
    sampleIdeas: [
      "Autonomous incident-triage copilot that correlates logs, traces, and recent commits.",
      "Multi-modal study companion that converts lecture recordings into interactive knowledge graphs.",
      "Local-first document extraction pipeline with deterministic schema validation.",
    ],
    textColor: "text-[#1e486a]",
    gradient:
      "radial-gradient(circle at 50% 50%, rgba(255,166,254,1) 14%, rgba(176,171,251,1) 57%, rgba(137,173,250,1) 78%, rgba(97,176,249,1) 100%)",
    tiles: [
      { cls: "left-[2%] top-[2%] w-[24%] h-[23%] bg-[#a0cffb]/30" },
      { cls: "left-[27%] top-[2%] w-[12%] h-[10%] bg-[#bcdbfc]/55" },
      { cls: "left-[40%] top-[2%] w-[12%] h-[10%] bg-[#d0a9fc]/65" },
      { cls: "left-[53%] top-[2%] w-[15%] h-[23%] bg-[#dda8fd]/35" },
      { cls: "left-[80%] top-[2%] w-[18%] h-[10%] bg-[#e2a8fd]/60" },
      { cls: "left-[27%] top-[13%] w-[25%] h-[12%] bg-[#d7e0fd]/45" },
      { cls: "left-[68%] top-[13%] w-[13%] h-[26%] bg-[#dea8fd]/50" },
      { cls: "left-[14%] top-[26%] w-[13%] h-[14%] bg-[#73affa]/45" },
      { cls: "left-[28%] top-[26%] w-[24%] h-[14%] bg-[#e9d9fe]/55" },
      { cls: "left-[80%] top-[26%] w-[12%] h-[14%] bg-[#d3a9fc]/40" },
      { cls: "left-[2%] top-[90%] w-[25%] h-[8%] bg-[#c4e1fd]/45" },
      { cls: "left-[68%] top-[90%] w-[14%] h-[8%] bg-[#5c81dc]/20" },
    ],
  },
  {
    title: "Cloud Native & Devops",
    tagline: "Automate infrastructure, observability, and resilient deployment pipelines.",
    description:
      "Craft developer tools and cloud-native platforms that make shipping software faster, safer, and easier to observe. Whether it is zero-downtime deployment automation, ephemeral preview environments, or smart cost optimization, build the backbone modern teams rely on.",
    prize: "₹25,000 + Cloud Credits",
    teamSize: "2–4 Builders",
    focusAreas: [
      "Kubernetes & Containers",
      "CI/CD Automation",
      "Observability & Tracing",
      "Infrastructure as Code",
    ],
    sampleIdeas: [
      "Pull-request preview orchestrator that spins up seeded database branches automatically.",
      "eBPF-powered service map visualizer highlighting latency spikes in real time.",
      "Self-healing deployment gate that rolls back releases on anomaly detection.",
    ],
    textColor: "text-[#652929]",
    gradient:
      "radial-gradient(circle at 50% 50%, rgba(255,161,204,1) 14%, rgba(255,121,160,1) 57%, rgba(255,81,116,1) 100%)",
    tiles: [
      { cls: "left-[2%] top-[2%] w-[9%] h-[13%] bg-[#ff9fbb]/60" },
      { cls: "left-[12%] top-[2%] w-[26%] h-[13%] bg-[#cf4572]/50" },
      { cls: "left-[51%] top-[2%] w-[12%] h-[25%] bg-[#ffc0cf]/45" },
      { cls: "left-[75%] top-[2%] w-[23%] h-[13%] bg-[#cf4b7a]/35" },
      { cls: "left-[38%] top-[16%] w-[12%] h-[13%] bg-[#ffccda]/50" },
      { cls: "left-[51%] top-[16%] w-[12%] h-[13%] bg-[#ff8bb4]/55" },
      { cls: "left-[75%] top-[16%] w-[13%] h-[13%] bg-[#ff8ba4]/65" },
      { cls: "left-[89%] top-[16%] w-[10%] h-[24%] bg-[#cf3f6a]/55" },
      { cls: "left-[2%] top-[29%] w-[21%] h-[11%] bg-[#cf4d7d]/35" },
      { cls: "left-[64%] top-[29%] w-[24%] h-[11%] bg-[#ffb8cc]/30" },
      { cls: "left-[10%] top-[90%] w-[13%] h-[8%] bg-[#cf4470]/35" },
      { cls: "left-[24%] top-[90%] w-[14%] h-[8%] bg-[#ff859e]/35" },
    ],
  },
  {
    title: "CyberSecurity & Intelligence",
    tagline: "Defend systems, detect threats early, and build privacy-first tooling.",
    description:
      "Tackle modern security challenges across application security, threat intelligence, and digital privacy. Build proactive scanners, zero-trust access helpers, or OSINT analysis dashboards that help defenders stay one step ahead.",
    prize: "₹25,000 + Security Swag",
    teamSize: "2–4 Builders",
    focusAreas: [
      "Threat Detection",
      "AppSec & SAST/DAST",
      "Zero-Trust Identity",
      "Privacy Engineering",
    ],
    sampleIdeas: [
      "Real-time dependency and secret-leakage guard for local developer workflows.",
      "Phishing & social-engineering analyzer for browser extensions and team inboxes.",
      "Interactive attack-path simulator for cloud IAM permissions.",
    ],
    textColor: "text-[#572424]",
    gradient:
      "radial-gradient(circle at 50% 50%, rgba(255,144,242,1) 0%, rgba(250,147,182,1) 25%, rgba(246,151,121,1) 50%, rgba(241,154,61,1) 75%, rgba(236,158,0,1) 100%)",
    tiles: [
      { cls: "left-[11%] top-[2%] w-[13%] h-[24%] bg-[#f994a1]/30" },
      { cls: "left-[25%] top-[2%] w-[13%] h-[24%] bg-[#ed9d0a]/35" },
      { cls: "left-[39%] top-[2%] w-[23%] h-[24%] bg-[#f8cca1]/40" },
      { cls: "left-[63%] top-[2%] w-[13%] h-[24%] bg-[#ed9d0d]/35" },
      { cls: "left-[89%] top-[2%] w-[9%] h-[24%] bg-[#f7d796]/40" },
      { cls: "left-[2%] top-[27%] w-[9%] h-[14%] bg-[#c2731e]/35" },
      { cls: "left-[39%] top-[27%] w-[23%] h-[14%] bg-[#fccfd7]/25" },
      { cls: "left-[77%] top-[27%] w-[12%] h-[12%] bg-[#c47142]/50" },
      { cls: "left-[89%] top-[27%] w-[9%] h-[14%] bg-[#c1731a]/50" },
      { cls: "left-[25%] top-[90%] w-[13%] h-[8%] bg-[#ec9e01]/30" },
      { cls: "left-[50%] top-[90%] w-[25%] h-[8%] bg-[#c1731c]/20" },
    ],
  },
  {
    title: "Open Innovation & Web3",
    tagline: "Reimagine open ecosystems, decentralized trust, and wildcard ideas.",
    description:
      "An open canvas for bold experiments that don't fit a single box—from decentralized coordination, verifiable credentials, and creator-owned protocols to civic tech and accessible everyday utilities.",
    prize: "₹25,000 + Ecosystem Grants",
    teamSize: "2–4 Builders",
    focusAreas: [
      "Decentralized Protocols",
      "Verifiable Identity",
      "Civic & Community Tech",
      "Wildcard Prototypes",
    ],
    sampleIdeas: [
      "Zero-knowledge event ticketing and proof-of-attendance pass for student communities.",
      "Peer-to-peer local resource sharing and micro-bounty board for campuses.",
      "Open-source hardware + web dashboard for neighborhood air-quality mapping.",
    ],
    textColor: "text-[#1e486a]",
    gradient:
      "radial-gradient(circle at 50% 50%, rgba(182,240,255,1) 14%, rgba(137,173,250,1) 60%, rgba(97,176,249,1) 100%)",
    tiles: [
      { cls: "left-[2%] top-[2%] w-[24%] h-[23%] bg-[#a0cffb]/30" },
      { cls: "left-[40%] top-[2%] w-[12%] h-[10%] bg-[#d0a9fc]/65" },
      { cls: "left-[53%] top-[2%] w-[15%] h-[23%] bg-[#dda8fd]/35" },
      { cls: "left-[27%] top-[13%] w-[25%] h-[12%] bg-[#d7e0fd]/45" },
      { cls: "left-[28%] top-[26%] w-[24%] h-[14%] bg-[#e9d9fe]/55" },
      { cls: "left-[68%] top-[90%] w-[14%] h-[8%] bg-[#5c81dc]/20" },
    ],
  },
] as const;

export function TracksSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.31);
  const [selectedTrack, setSelectedTrack] = useState<
    (typeof TRACKS)[number] | null
  >(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    setProgress(Math.min(1, Math.max(0.31, 0.31 + ratio * 0.69)));
  };

  return (
    <section
      id="tracks"
      className="relative min-h-svh w-full bg-[#ebebeb] overflow-hidden pt-28 sm:pt-32 pb-12 sm:pb-16 flex flex-col justify-between"
    >
      {/* Top-left corner accent */}
      <div
        aria-hidden="true"
        className="flex items-center gap-6 absolute top-7 left-6 pointer-events-none select-none"
      >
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
        <div
          data-scroll-line
          data-scroll-origin="left center"
          className="h-[2px] w-[150px] sm:w-[220px] lg:w-[280px] bg-[#b8668f]/60"
        />
      </div>
      <div
        aria-hidden="true"
        data-scroll-line="vertical"
        data-scroll-origin="center top"
        className="hidden md:block absolute top-20 left-[34px] w-[2px] h-[240px] bg-[#b8668f]/60 pointer-events-none"
      />

      {/* Scrollable Track Cards + Progress Bar */}
      <div className="relative z-10 w-full mt-8">
        {/* Mobile-only heading above the cards */}
        <h2
          data-scroll-rise
          data-scroll-y="44"
          data-scroll-scale="0.96"
          data-scroll-origin="left center"
          className="sm:hidden px-5 mb-6 text-left font-space font-normal text-black text-4xl min-[400px]:text-5xl leading-none tracking-[-0.03em]"
        >
          Fab Tracks
        </h2>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 sm:gap-7 overflow-x-auto pl-5 sm:pl-20 pr-5 sm:pr-12 lg:pr-20 scroll-pl-5 sm:scroll-pl-20 pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TRACKS.map((track, index) => (
            <div
              key={track.title}
              data-scroll-rise
              data-scroll-y="50"
              data-scroll-scale="0.94"
              data-scroll-start={`top ${96 - index * 2}%`}
              data-scroll-end={`top ${48 - index * 2}%`}
              className="shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => setSelectedTrack(track)}
                className="group relative w-[min(280px,calc(100vw-2.5rem))] sm:w-[340px] lg:w-[380px] h-[300px] sm:h-[330px] rounded-[34px] border-[5px] border-white overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2551f2]"
                style={{ backgroundImage: track.gradient }}
              >
                {/* Geometric mosaic overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                >
                  {track.tiles.map((tile, i) => (
                    <div key={i} className={`absolute ${tile.cls}`} />
                  ))}
                </div>

                {/* Top-right circular arrow button */}
                <div className="absolute top-10 right-10 size-14 sm:size-16 rounded-full bg-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="size-7 text-[#2551f2] stroke-[2]" />
                </div>

                {/* Track Title */}
                <h3
                  className={`absolute left-7 right-7 bottom-9 font-space font-bold text-2xl sm:text-[30px] leading-[1.12] tracking-[-0.03em] ${track.textColor}`}
                >
                  {track.title}
                </h3>
              </button>
            </div>
          ))}
        </div>

        {/* Progress Track Bar */}
        <div className="px-5 sm:px-20 mt-4">
          <div className="w-full h-4 bg-[#d9d9d9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2551f2] rounded-full transition-all duration-150"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Title + Pixel Garden */}
      <div className="relative z-10 w-full px-5 sm:px-20 mt-10 sm:mt-14">
        <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-6">
          <h2
            data-scroll-rise
            data-scroll-y="44"
            data-scroll-scale="0.96"
            data-scroll-origin="left center"
            className="hidden sm:block font-space font-normal text-black sm:text-7xl lg:text-[88px] leading-none tracking-[-0.03em] pb-2 sm:pb-5"
          >
            Fab Tracks
          </h2>

          {/* 3-flower pixel garden sitting flush on the bottom accent line */}
          <div
            aria-hidden="true"
            className="flex items-end justify-center sm:justify-end -space-x-2 shrink-0 sm:pr-10 lg:pr-16 translate-y-[11px]"
          >
            <PixelBloom
              data={flower1 as PixelBloomData}
              data-scroll-parallax="6"
              className="w-[68px] sm:w-[105px] lg:w-[120px] h-auto"
            />
            <PixelBloom
              data={flower2 as PixelBloomData}
              data-scroll-parallax="10"
              className="w-[62px] sm:w-[96px] lg:w-[110px] h-auto"
            />
            <PixelBloom
              data={flower3 as PixelBloomData}
              data-scroll-parallax="14"
              className="w-[56px] sm:w-[88px] lg:w-[100px] h-auto"
            />
          </div>
        </div>

        {/* Bottom accent line + corner flower */}
        <div className="flex items-center gap-6">
          <div
            data-scroll-line
            data-scroll-origin="left center"
            className="h-[2px] flex-1 bg-[#b8668f]/70"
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
              className="size-[22px] rotate-180 shrink-0"
            />
          </div>
        </div>
      </div>

      {/* Track Details Dialog */}
      <Dialog
        open={selectedTrack !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTrack(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="w-[calc(100%-1.5rem)] sm:max-w-lg max-h-[calc(100svh-1.5rem)] overflow-y-auto overscroll-contain rounded-[28px] border-4 border-white bg-[#f7f7f7] p-0 shadow-2xl gap-0"
        >
          {selectedTrack && (
            <>
              <div
                className="relative px-6 pt-7 pb-6 overflow-hidden"
                style={{ backgroundImage: selectedTrack.gradient }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-80"
                >
                  {selectedTrack.tiles.map((tile, i) => (
                    <div key={i} className={`absolute ${tile.cls}`} />
                  ))}
                </div>

                <DialogHeader className="relative z-10 pr-12">
                  <DialogTitle
                    className={`font-space font-bold text-2xl sm:text-[28px] leading-[1.12] tracking-[-0.03em] ${selectedTrack.textColor}`}
                  >
                    {selectedTrack.title}
                  </DialogTitle>
                  <DialogDescription
                    className={`font-jakarta text-sm sm:text-base font-medium leading-snug opacity-90 ${selectedTrack.textColor}`}
                  >
                    {selectedTrack.tagline}
                  </DialogDescription>
                </DialogHeader>

                <DialogClose
                  aria-label="Close track details"
                  onClick={() => setSelectedTrack(null)}
                  className="absolute top-4 right-4 z-20 size-9 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
                >
                  <X className="size-4" />
                </DialogClose>
              </div>

              <div className="px-6 py-5 space-y-5 text-black">
                <p className="font-jakarta text-sm leading-relaxed text-black/80">
                  {selectedTrack.description}
                </p>

                <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 border border-black/5">
                    <Trophy className="size-4 text-[#2551f2] shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-black/50 font-medium">
                        Track Prize
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        {selectedTrack.prize}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 border border-black/5">
                    <Users className="size-4 text-[#2551f2] shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-black/50 font-medium">
                        Team Size
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        {selectedTrack.teamSize}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-space text-xs uppercase tracking-wider text-black/55 font-semibold mb-2">
                    Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrack.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-medium text-black/85 border border-black/10"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-space text-xs uppercase tracking-wider text-black/55 font-semibold mb-2 flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-[#2551f2]" />
                    Sample Problem Ideas
                  </h4>
                  <ul className="space-y-1.5 text-sm text-black/80 font-jakarta">
                    {selectedTrack.sampleIdeas.map((idea) => (
                      <li key={idea} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 rounded-full bg-[#2551f2] shrink-0" />
                        <span>{idea}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
