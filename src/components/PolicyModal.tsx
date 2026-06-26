import React, { useState } from "react";
import { X, ShieldAlert, FileText, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PolicyModalProps {
  isOpen: boolean;
  type: "privacy" | "terms" | "contact";
  onClose: () => void;
}

export default function PolicyModal({ isOpen, type, onClose }: PolicyModalProps) {
  // Contact state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
      }, 2500);
    }, 1200);
  };

  const getTitle = () => {
    switch (type) {
      case "privacy":
        return "Privacy Policy";
      case "terms":
        return "Terms of Service";
      case "contact":
        return "Contact Support";
      default:
        return "";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="policy-modal-overlay">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-cosmic-card border border-cosmic-border rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            id="policy-modal"
          >
            {/* Top gradient border ornament */}
            <div className="h-[3px] bg-gradient-to-r from-cosmic-purple via-cosmic-blue to-cosmic-cyan shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-cosmic-border shrink-0">
              <div className="flex items-center gap-2.5">
                {type === "privacy" && <ShieldAlert className="w-5 h-5 text-cosmic-purple" />}
                {type === "terms" && <FileText className="w-5 h-5 text-cosmic-cyan" />}
                {type === "contact" && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                <h3 className="text-xl font-bold text-white">{getTitle()}</h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-cosmic-dark border border-cosmic-border hover:border-slate-600 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
                id="policy-modal-close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto flex-1 leading-relaxed text-sm text-slate-300">
              {type === "privacy" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Last Updated: June 2026</p>
                  <p>
                    At <strong>ReelSaver</strong>, accessible from this applet platform, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by ReelSaver and how we use it.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">1. Log Files and Analytical Data</h4>
                  <p>
                    ReelSaver follows a standard procedure of utilizing server logs. When you download public Instagram video assets, we process the request on the fly. We do not maintain historical logs of which video urls you have converted or which devices requested downloads.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">2. Cookies and Cache Properties</h4>
                  <p>
                    Like any other website, ReelSaver can use local storage cookies to save user visual preferences (e.g., keeping track of dark styling presets, paste history lists). These files are strictly non-tracking and remain cached inside your browser.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">3. Third Party Services & API Compliance</h4>
                  <p>
                    We request and scrap media content from Instagram's public endpoints. We are completely independent of Instagram, Facebook, and Meta Inc. All content retrieved belongs to the respective creators. We encourage users to obtain copyrights before repurposing or redistributing media assets.
                  </p>
                </div>
              )}

              {type === "terms" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Last Updated: June 2026</p>
                  <p>
                    Welcome to <strong>ReelSaver</strong>. By accessing our platform downloader utilities, you agree to comply with and be bound by the following terms and conditions of usage.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">1. Fair and Non-Commercial Usage</h4>
                  <p>
                    This service is provided strictly as a educational and personal productivity utility. You are forbidden from downloading materials to which you do not have appropriate license, ownership, or fair use rights. ReelSaver does not hold license of any downloaded material.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">2. Absolute Disclaimer of Warranties</h4>
                  <p>
                    THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE". REELSAVER HEREBY DISCLAIMS ALL WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT GUARANTEE INSTAGRAM SCRAPING SERVICES WILL WORK AT ALL TIMES, DUE TO CONTINUOUS CHANGES TO METADATA RULES AND FIREWALL BLOCKADES DEPLOYED BY FACEBOOK / META PLATFORMS.
                  </p>
                  <h4 className="text-white font-bold text-base mt-6">3. System Abuse Policies</h4>
                  <p>
                    Any automated scrapping, denial of service attempts, or excessive API requesting targeted towards the ReelSaver endpoints will result in temporary or permanent IP bans through our cloud firewall rate limit protection filters.
                  </p>
                </div>
              )}

              {type === "contact" && (
                <div>
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-12 px-4"
                      id="contact-success"
                    >
                      <div className="w-14 h-14 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-2">Message Received Successfully!</h4>
                      <p className="text-sm text-slate-400 max-w-sm">
                        Thank you for reaching out to ReelSaver support. Our creator support team will respond back within 24 business hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-form">
                      <p className="text-slate-400 text-sm mb-4">
                        Have questions, found a bug with video links, or want to give feedback? Send us a quick note below:
                      </p>

                      <div>
                        <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Jane Doe"
                          className="w-full px-4 py-3 rounded-xl bg-cosmic-dark border border-cosmic-border text-white focus:border-cosmic-purple focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jane@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-cosmic-dark border border-cosmic-border text-white focus:border-cosmic-purple focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                          Message Details
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Provide the Instagram Reel link or issue details here..."
                          className="w-full px-4 py-3 rounded-xl bg-cosmic-dark border border-cosmic-border text-white focus:border-cosmic-purple focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white font-bold tracking-wide transition-all shadow-md hover:shadow-cosmic-purple/10 active:scale-95 flex items-center justify-center gap-2"
                        id="btn-contact-submit"
                      >
                        {isSubmitting ? "Sending..." : "Submit Message"}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
