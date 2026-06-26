import { Film, Github, ShieldCheck, Mail, Globe } from "lucide-react";

interface FooterProps {
  onContactClick: () => void;
  onPrivacyClick: () => void;
  onTermsClick: () => void;
}

export default function Footer({ onContactClick, onPrivacyClick, onTermsClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative bg-cosmic-dark border-t border-cosmic-border pt-10 md:pt-20 pb-6 md:pb-10 px-4 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-8 md:pb-14 border-b border-cosmic-border/50">
          {/* Brand block */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-tr from-cosmic-purple to-cosmic-blue p-[1.5px]">
                <div className="flex items-center justify-center w-full h-full bg-cosmic-dark rounded-[6px]">
                  <Film className="w-3.5 h-3.5 text-cosmic-purple" />
                </div>
              </div>
              <span className="text-base md:text-lg font-black bg-gradient-to-r from-white via-slate-200 to-cosmic-purple bg-clip-text text-transparent tracking-tight">
                ReelSaver
              </span>
            </div>
            <p className="text-slate-400 text-xs md:text-sm max-w-sm leading-relaxed font-normal">
              ReelSaver is a premium web utility built to help creators, curators, and users save high-fidelity Instagram Reels offline in just a few clicks. Fast, secure, and always free.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-cosmic-card hover:bg-slate-800 border border-cosmic-border hover:border-slate-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <div
                onClick={onContactClick}
                className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-cosmic-card hover:bg-slate-800 border border-cosmic-border hover:border-slate-600 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
                aria-label="Email support"
              >
                <Mail className="w-3.5 h-3.5" />
              </div>
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-cosmic-card hover:bg-slate-800 border border-cosmic-border hover:border-slate-600 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer" aria-label="Web">
                <Globe className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Nav links columns */}
          <div className="md:col-span-3">
            <h4 className="text-white font-extrabold text-xs md:text-sm uppercase tracking-widest mb-3 md:mb-4">Utility Pages</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm">
              <li>
                <a href="#downloader" className="text-slate-400 hover:text-white transition-colors">Downloader System</a>
              </li>
              <li>
                <a href="#features" className="text-slate-400 hover:text-white transition-colors">Features List</a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-400 hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white transition-colors">FAQ Support</a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-extrabold text-xs md:text-sm uppercase tracking-widest mb-3 md:mb-4">Legal & Privacy</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm">
              <li>
                <button onClick={onPrivacyClick} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer text-xs md:text-sm">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={onTermsClick} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer text-xs md:text-sm">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={onContactClick} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer text-xs md:text-sm">
                  Support / Contact Form
                </button>
              </li>
              <li className="flex items-center gap-1.5 text-[10px] md:text-xs text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-500/10 px-2.5 py-1.5 rounded-lg max-w-max mt-2">
                <ShieldCheck className="w-3.5 h-3.5" /> SSL Secured Checkout
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Warning - critical for premium SaaS feeling and intellectual compliance */}
        <div className="py-4 md:py-6 border-b border-cosmic-border/50 text-[10px] md:text-[11px] text-slate-500 leading-relaxed font-medium">
          <span className="text-slate-400 font-bold uppercase tracking-wider block mb-0.5 md:mb-1">Disclaimer</span>
          ReelSaver is not affiliated with, authorized, sponsored, or endorsed by Instagram, Facebook, or Meta Platforms, Inc. All Instagram trademarks, names, and assets are property of Meta Platforms Inc. ReelSaver is an independent utility designed only to help users download public visual content for personal offline storage and educational purposes.
        </div>

        {/* Footer bottom */}
        <div className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4 text-[10px] md:text-xs text-slate-500 font-medium text-center sm:text-left">
          <p>© {currentYear} ReelSaver • Fast Instagram Reels Downloader. All Rights Reserved.</p>
          <div className="flex gap-3 md:gap-4">
            <button onClick={onPrivacyClick} className="hover:text-slate-300 transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={onTermsClick} className="hover:text-slate-300 transition-colors cursor-pointer">Terms of Service</button>
            <button onClick={onContactClick} className="hover:text-slate-300 transition-colors cursor-pointer">Contact Us</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
