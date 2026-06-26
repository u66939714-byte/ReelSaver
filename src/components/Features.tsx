import { Zap, Shield, Sparkles, Smartphone, Award, DollarSign } from "lucide-react";
import { motion } from "motion/react";
import { FeatureItem } from "../types";

export default function Features() {
  const features: FeatureItem[] = [
    {
      id: "fast",
      title: "Fast Download",
      description: "Our high-speed servers process and deliver your MP4 videos in seconds. No waiting or lag.",
      iconName: "Zap",
    },
    {
      id: "quality",
      title: "High Quality Videos",
      description: "Save Instagram Reels in original high definition up to 1080p without any visual compression.",
      iconName: "Sparkles",
    },
    {
      id: "no-login",
      title: "No Login Required",
      description: "No accounts, no registrations, no passwords. Just paste your link and enjoy instant downloads.",
      iconName: "Award",
    },
    {
      id: "mobile",
      title: "Mobile Friendly",
      description: "Perfectly optimized for iOS and Android. Download Reels directly to your phone camera roll.",
      iconName: "Smartphone",
    },
    {
      id: "free",
      title: "Free Forever",
      description: "Unlimited downloads with absolutely zero premium fees, subscriptions, or hidden charges.",
      iconName: "DollarSign",
    },
    {
      id: "secure",
      title: "Secure Tool",
      description: "Industry-standard SSL encryption. We never keep logs or store user video links.",
      iconName: "Shield",
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case "Zap":
        return <Zap className="w-5 h-5 md:w-6 md:h-6 text-cosmic-purple" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-cosmic-cyan" />;
      case "Award":
        return <Award className="w-5 h-5 md:w-6 md:h-6 text-cosmic-blue" />;
      case "Smartphone":
        return <Smartphone className="w-5 h-5 md:w-6 md:h-6 text-indigo-400" />;
      case "DollarSign":
        return <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />;
      case "Shield":
        return <Shield className="w-5 h-5 md:w-6 md:h-6 text-violet-400" />;
      default:
        return <Zap className="w-5 h-5 md:w-6 md:h-6 text-cosmic-purple" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="features" className="relative py-12 md:py-24 px-4 overflow-hidden border-t border-cosmic-border/40">
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 w-[30vw] h-[30vw] radial-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <span className="text-cosmic-purple text-[10px] md:text-xs font-extrabold uppercase tracking-widest bg-cosmic-purple/10 border border-cosmic-purple/20 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full">
            Premium Features
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mt-3 md:mt-4 tracking-tight">
            Designed for{" "}
            <span className="bg-gradient-to-r from-cosmic-purple to-cosmic-cyan bg-clip-text text-transparent">
              Speed & Simplicity
            </span>
          </h2>
          <p className="text-slate-400 mt-2 md:mt-4 text-xs md:text-lg">
            ReelSaver is engineered to provide the absolute best downloading experience with no friction, no limits, and absolute privacy.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8"
          id="features-grid"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              className="group p-4 md:p-8 rounded-xl md:rounded-3xl glass-panel border-cosmic-border hover:border-cosmic-purple/30 transition-all duration-300 hover:shadow-xl hover:shadow-cosmic-purple/5 relative"
            >
              {/* Feature card ornament top light */}
              <div className="absolute top-0 left-4 right-4 md:left-8 md:right-8 h-[1px] bg-gradient-to-r from-transparent via-cosmic-purple/20 to-transparent group-hover:via-cosmic-purple/40 transition-all" />

              <div className="flex flex-col md:flex-row items-start md:items-center gap-2.5 md:gap-4 mb-3 md:mb-5">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-cosmic-card border border-cosmic-border flex items-center justify-center transition-colors group-hover:bg-slate-950 shrink-0">
                  {getIcon(feature.iconName)}
                </div>
                <h3 className="text-sm md:text-lg font-extrabold text-white group-hover:text-cosmic-purple transition-colors">
                  {feature.title}
                </h3>
              </div>
              <p className="text-slate-400 text-[11px] md:text-sm leading-relaxed font-normal">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
