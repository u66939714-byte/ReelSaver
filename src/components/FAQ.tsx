import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>("faq-1");

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      question: "Is ReelSaver free?",
      answer: "Yes, ReelSaver is 100% free forever. You can download as many Instagram Reels as you want without any restrictions, charges, or hidden subscription plans.",
    },
    {
      id: "faq-2",
      question: "How fast does downloading work?",
      answer: "Downloaded content is made ready in milliseconds. Once you paste the Reel link, our backend instantly extracts the direct streaming MP4 link so you can save it without lag or delay.",
    },
    {
      id: "faq-3",
      question: "Do I need an Instagram account?",
      answer: "No, you don't need to log in or even have an Instagram account. ReelSaver is an external downloader that functions fully without credentials or login access.",
    },
    {
      id: "faq-4",
      question: "Can I use it on mobile?",
      answer: "Absolutely! ReelSaver is fully responsive and supports iOS (Safari) and Android (Chrome) browsers. You can download files and save them directly to your phone storage or files directory.",
    },
    {
      id: "faq-5",
      question: "Is there a limit on how many videos I can download?",
      answer: "No, there are absolutely no limits. Download as many videos, posts, and clips as you wish.",
    },
    {
      id: "faq-6",
      question: "Is using ReelSaver safe and secure?",
      answer: "Yes, security is our top priority. We do not store any of your personal data, browser sessions, or video downloads. All traffic is secured using high-grade SSL certificates.",
    }
  ];

  const handleToggle = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-12 md:py-24 px-4 overflow-hidden border-b border-cosmic-border/40">
      {/* Background visual highlight */}
      <div className="absolute right-[5%] bottom-1/4 w-[30vw] h-[30vw] radial-glow pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <span className="text-cosmic-purple text-[10px] md:text-xs font-extrabold uppercase tracking-widest bg-cosmic-purple/10 border border-cosmic-purple/20 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full">
            FAQ Center
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 md:mt-4 tracking-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-cosmic-purple to-cosmic-cyan bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-slate-400 mt-2 md:mt-4 text-xs md:text-lg">
            Got queries? We have answers. Find everything you need to know about ReelSaver.
          </p>
        </div>

        <div className="space-y-2.5 md:space-y-4" id="faq-accordion-group">
          {faqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl md:rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-cosmic-card border-cosmic-purple/40 shadow-lg shadow-cosmic-purple/5"
                    : "bg-cosmic-card/40 border-cosmic-border hover:border-slate-700 hover:bg-cosmic-card/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(faq.id)}
                  className="w-full flex items-center justify-between p-4 md:p-6 text-left cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                  id={`btn-${faq.id}`}
                >
                  <div className="flex items-center gap-2.5 md:gap-3.5 pr-4">
                    <HelpCircle className={`w-4 h-4 md:w-5 md:h-5 shrink-0 transition-colors ${isOpen ? "text-cosmic-purple" : "text-slate-400"}`} />
                    <span className="font-bold text-white text-sm md:text-lg">{faq.question}</span>
                  </div>
                  <div className={`w-6 h-6 md:w-8 md:h-8 rounded-lg bg-cosmic-dark flex items-center justify-center border border-cosmic-border shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 border-cosmic-purple/30" : ""}`}>
                    <ChevronDown className={`w-3.5 h-3.5 md:w-4 md:h-4 ${isOpen ? "text-cosmic-purple" : "text-slate-400"}`} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 md:px-6 md:pb-6 pt-1 text-slate-300 text-xs md:text-base leading-relaxed border-t border-cosmic-border/30 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
