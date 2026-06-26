import { Link, Clipboard, Download, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { StepItem } from "../types";

export default function HowItWorks() {
  const steps: StepItem[] = [
    {
      number: 1,
      title: "Copy Reel Link",
      description: "Open the Instagram app or website, find the Reel you want to save, click the share icon, and choose 'Copy Link'.",
    },
    {
      number: 2,
      title: "Paste URL Here",
      description: "Head back to ReelSaver, paste the copied link into the input field at the top of the page in one click.",
    },
    {
      number: 3,
      title: "Download Video",
      description: "Click the 'Download' button, choose your preferred MP4 resolution, and grab your premium file instantly.",
    },
  ];

  const getStepIcon = (num: number) => {
    switch (num) {
      case 1:
        return <Link className="w-5 h-5 text-cosmic-purple" />;
      case 2:
        return <Clipboard className="w-5 h-5 text-cosmic-cyan" />;
      case 3:
        return <Download className="w-5 h-5 text-emerald-400" />;
      default:
        return <Link className="w-5 h-5 text-cosmic-purple" />;
    }
  };

  return (
    <section id="how-it-works" className="relative py-12 md:py-24 px-4 overflow-hidden bg-cosmic-card/30 border-t border-b border-cosmic-border/40">
      {/* Background visual light */}
      <div className="absolute left-[10%] bottom-1/4 w-[25vw] h-[25vw] radial-glow-cyan pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <span className="text-cosmic-cyan text-[10px] md:text-xs font-extrabold uppercase tracking-widest bg-cosmic-cyan/10 border border-cosmic-cyan/20 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full">
            Quick Guide
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 md:mt-4 tracking-tight">
            How It{" "}
            <span className="bg-gradient-to-r from-cosmic-cyan via-cosmic-blue to-cosmic-purple bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-slate-400 mt-2 md:mt-4 text-xs md:text-lg">
            Follow three easy steps to download any Instagram Reel or video straight to your hard drive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-stretch" id="how-it-works-steps">
          {steps.map((step, idx) => (
            <div key={step.number} className="relative flex flex-col justify-between h-full">
              {/* Connector line for large screens */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[44px] left-[calc(100%-20px)] w-10 z-0">
                  <ArrowRight className="w-5 h-5 text-cosmic-border animate-pulse" />
                </div>
              )}

              <div className="p-5 md:p-8 rounded-xl md:rounded-3xl glass-panel border-cosmic-border flex-1 flex flex-col items-start relative overflow-hidden group hover:border-cosmic-cyan/30 transition-all duration-300">
                {/* Number Accent backdrop */}
                <span className="absolute -top-4 -right-4 text-7xl md:text-9xl font-black text-slate-800/10 select-none group-hover:text-cosmic-cyan/5 transition-colors">
                  {step.number}
                </span>

                <div className="flex items-center gap-3.5 mb-4 md:mb-6 z-10">
                  <div className="w-9 h-9 md:w-11 md:h-11 rounded-lg md:rounded-xl bg-gradient-to-tr from-cosmic-cyan/20 to-cosmic-blue/10 flex items-center justify-center border border-cosmic-cyan/20">
                    {getStepIcon(step.number)}
                  </div>
                  <span className="text-[10px] md:text-xs font-bold text-cosmic-cyan uppercase tracking-widest bg-cosmic-cyan/5 border border-cosmic-cyan/10 px-1.5 py-0.5 rounded-md">
                    Step {step.number}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-white mb-2 z-10 group-hover:text-cosmic-cyan transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed z-10 font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
