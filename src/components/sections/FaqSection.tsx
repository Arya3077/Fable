import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    id: "faq-1",
    question: "Can I participate in Fable: Chapter 01?",
    answer:
      "Well, unless you’re an alien, everyone is welcome at Fable. Builders, enthusiasts, big-brained idea cooking nerds, this is your event.",
  },
  {
    id: "faq-2",
    question: "How many members can be in a team?",
    answer:
      "You can team up with 2 to 4 builders. Solo hackers are also welcome to find teammates during the team-formation session before hacking begins.",
  },
  {
    id: "faq-3",
    question: "Is there any registration fee?",
    answer:
      "No! Fable: Chapter 01 is completely free for shortlisted teams, with meals, swag, and 24 hours of mentorship included.",
  },
  {
    id: "faq-4",
    question: "What should I bring to the hackathon?",
    answer:
      "Bring your laptop, chargers, student ID, and any hardware you plan to prototype with. We’ll take care of Wi-Fi, power, food, and caffeine.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="relative sm:min-h-svh w-full bg-[#ebebeb] px-5 sm:px-12 lg:px-20 pt-12 sm:pt-36 pb-12 sm:pb-24 flex items-start sm:items-center"
    >
      <div className="max-w-[1520px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Heading */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-center text-left lg:text-center">
          <h2
            data-scroll-rise
            data-scroll-y="48"
            data-scroll-scale="0.94"
            data-scroll-origin="left center"
            className="font-space font-normal text-black text-5xl min-[400px]:text-6xl sm:text-8xl xl:text-[136px] leading-none tracking-[-0.03em]"
          >
            FA<span className="text-[#2551f2]">Q</span>s
          </h2>
          <p
            data-scroll-rise
            data-scroll-y="28"
            className="font-space font-normal text-[#5c5c5c] text-base sm:text-xl xl:text-2xl tracking-[-0.03em] mt-3"
          >
            frequently asked questions.
          </p>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 w-full">
          <Accordion defaultValue={["faq-1"]} className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                data-scroll-rise
                data-scroll-y="28"
                data-scroll-scale="0.97"
                data-scroll-start={`top ${96 - index * 2}%`}
                data-scroll-end={`top ${55 - index * 2}%`}
                className="border-b border-[#b5b5b5] py-4 sm:py-6"
              >
                <AccordionTrigger className="gap-4 font-space font-normal text-base min-[400px]:text-lg sm:text-xl xl:text-2xl leading-tight tracking-[-0.02em] text-black hover:no-underline py-2 items-center [&_[data-slot=accordion-trigger-icon]]:size-5 [&_[data-slot=accordion-trigger-icon]]:text-black">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-space font-normal text-[#454545] text-sm sm:text-base xl:text-lg leading-relaxed tracking-[-0.01em] pt-2 pb-1">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
