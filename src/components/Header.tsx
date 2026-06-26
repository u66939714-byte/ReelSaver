import React, { useState, useEffect } from "react";
import { Download, Film, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cosmic-dark/80 backdrop-blur-md border-b border-cosmic-border py-2 md:py-4 shadow-lg shadow-cosmic-dark/20"
          : "bg-transparent py-3 md:py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-2 group"
            id="header-logo"
          >
            <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-tr from-cosmic-purple to-cosmic-blue p-[1.5px] md:p-[2px] transition-transform duration-300 group-hover:scale-105">
              <div className="flex items-center justify-center w-full h-full bg-cosmic-dark rounded-[7px] md:rounded-[10px]">
                <Film className="w-4 h-4 md:w-5 md:h-5 text-cosmic-purple group-hover:text-cosmic-cyan transition-colors duration-300" />
              </div>
              <Download className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-white absolute -bottom-0.5 -right-0.5 bg-gradient-to-tr from-cosmic-purple to-cosmic-blue rounded-full p-0.5 border border-cosmic-dark" />
            </div>
            <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-cosmic-purple bg-clip-text text-transparent tracking-tight">
              ReelSaver
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-sm font-medium text-slate-300 hover:text-white hover:shadow-glow transition-all duration-200 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cosmic-purple to-cosmic-blue transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Call To Action Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#downloader"
              onClick={(e) => handleScrollTo(e, "#downloader")}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-cosmic-purple to-cosmic-blue hover:from-cosmic-purple/90 hover:to-cosmic-blue/90 text-white text-sm font-medium shadow-md shadow-cosmic-purple/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Download Now
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white bg-cosmic-card border border-cosmic-border focus:outline-none"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 border-b border-cosmic-border bg-cosmic-dark/95 backdrop-blur-lg shadow-xl"
            id="mobile-nav-drawer"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="block px-4 py-3 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-cosmic-card/50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-cosmic-border/50 px-4">
                <a
                  href="#downloader"
                  onClick={(e) => handleScrollTo(e, "#downloader")}
                  className="block w-full py-3 text-center rounded-lg bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white text-base font-medium shadow-md shadow-cosmic-purple/15 hover:shadow-lg hover:shadow-cosmic-purple/25 transition-all"
                >
                  Download Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
