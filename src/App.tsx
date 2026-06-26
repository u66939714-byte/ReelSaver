import { useState } from "react";
import Header from "./components/Header";
import HeroDownloader from "./components/HeroDownloader";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PolicyModal from "./components/PolicyModal";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [modalType, setModalType] = useState<"privacy" | "terms" | "contact" | null>(null);

  const openModal = (type: "privacy" | "terms" | "contact") => {
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
  };

  return (
    <div className="min-h-screen bg-cosmic-dark text-slate-100 flex flex-col font-sans selection:bg-cosmic-purple/30 selection:text-white" id="home">
      {/* Custom Mouse Cursor Effect */}
      <CustomCursor />

      {/* Dynamic Header */}
      <Header />

      {/* Main content body */}
      <main className="flex-1">
        {/* Hero & Downloader form section */}
        <HeroDownloader />

        {/* Feature grid display */}
        <Features />

        {/* Step-by-step guidance section */}
        <HowItWorks />

        {/* Accordion FAQ questions */}
        <FAQ />
      </main>

      {/* Footer copyright, utility links & disclaimer statement */}
      <Footer
        onContactClick={() => openModal("contact")}
        onPrivacyClick={() => openModal("privacy")}
        onTermsClick={() => openModal("terms")}
      />

      {/* Reusable modal container for privacy, terms, and contacts */}
      <PolicyModal
        isOpen={modalType !== null}
        type={modalType || "privacy"}
        onClose={closeModal}
      />
    </div>
  );
}

