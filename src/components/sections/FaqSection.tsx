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
    id: "faq-offline",
    question: "Is this an online or offline event?",
    answer:
      "Offline, all the way. Pack your laptop, not your pajamas. Wi-Fi can’t hand you a slice of pizza, so you’ll have to show up in person.",
  },
  {
    id: "faq-2",
    question: "How many members can be in a team?",
    answer:
      "Three's a team, four's a party, five's a crowd. Teams need a minimum of 3 members and a maximum of 4.",
  },
  {
    id: "faq-shortlisting",
    question: "Is there any shortlisting?",
    answer:
      "Yes! We'll hand you problem statements, and you pitch your idea for one of them. We shortlist the strongest ideas, and that's how we pick the final teams that get to board Fable: Chapter 01.",
  },
  {
    id: "faq-3",
    question: "Is there any registration fee?",
    answer:
      "Yep, ₹300 per head, collected only after you're shortlisted. No shortlist, no payment. Plus, the team with the top μLearn Karma points (above Level 5) gets in free.",
  },
  {
    id: "faq-accommodation",
    question: "Will accommodation and food be provided?",
    answer:
      "Yes to both! You get a spot for power naps and energy breaks, plus food to keep the code flowing, because even great builders need to recharge.",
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
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <h2
            className="font-space font-normal text-black text-5xl min-[400px]:text-6xl sm:text-8xl xl:text-[136px] leading-none tracking-[-0.03em]"
          >
            FA<span className="text-[#2551f2]">Q</span>s
          </h2>
          <p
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
                className="border-b border-[#d0d0d0] py-4 sm:py-6"
              >
                <AccordionTrigger data-umami-event="faq-click" data-umami-event-question={faq.id} className="gap-4 font-space font-normal text-base min-[400px]:text-lg sm:text-xl xl:text-2xl leading-tight tracking-[-0.02em] text-black hover:no-underline py-2 items-center [&_[data-slot=accordion-trigger-icon]]:size-5 [&_[data-slot=accordion-trigger-icon]]:text-black">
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
