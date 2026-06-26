import React, { useState, useRef } from "react";
import { Download, Clipboard, Link2, RefreshCw, AlertTriangle, CheckCircle, Video, ThumbsUp, MessageSquare, Music, Film, Smartphone, Zap, Check, Sparkles, Clock, HardDrive } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { DownloadResponse } from "../types";

const DEFAULT_QUALITIES = [
  {
    id: "360p",
    label: "360p (Low Quality)",
    badge: "📱 Mobile",
    resolution: "360 x 640",
    size: "~1.8 MB",
    available: true,
    fps: 30,
    description: "Small size & fast download"
  },
  {
    id: "480p",
    label: "480p (Standard)",
    badge: "⚡ Fast",
    resolution: "480 x 854",
    size: "~3.6 MB",
    available: true,
    fps: 30,
    description: "Balanced quality & size"
  },
  {
    id: "720p",
    label: "720p HD",
    badge: "✓ Recommended",
    resolution: "720 x 1280",
    size: "~7.5 MB",
    available: true,
    fps: 30,
    description: "Better quality"
  },
  {
    id: "1080p",
    label: "1080p Full HD",
    badge: "⭐ Best",
    resolution: "1080 x 1920",
    size: "~13.5 MB",
    available: true,
    fps: 60,
    description: "Best quality & highest resolution"
  },
  {
    id: "original",
    label: "Original Quality",
    badge: "✨ Source",
    resolution: "Original Res",
    size: "~11.4 MB",
    available: true,
    fps: 30,
    description: "Download source quality"
  }
];

export default function HeroDownloader() {
  const [inputUrl, setInputUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloadingFile, setIsDownloadingFile] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<DownloadResponse | null>(null);
  const [selectedQuality, setSelectedQuality] = useState("1080p");
  const [selectedFormat, setSelectedFormat] = useState("mp4"); // "mp4", "webm", "mp3", "m4a"
  const [copiedLink, setCopiedLink] = useState(false);
  const [pasted, setPasted] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbnailError, setThumbnailError] = useState(false);
  const [posterUrl, setPosterUrl] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const generateCanvasPoster = (videoUrl: string) => {
    if (!videoUrl) return;
    const video = document.createElement("video");
    video.src = videoUrl;
    video.crossOrigin = "anonymous";
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;
    video.currentTime = 0.1;

    const captureFrame = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg");
          setPosterUrl(dataUrl);
        }
      } catch (err) {
        console.warn("Canvas capture error (cross-origin or format issue):", err);
      }
    };

    video.onseeked = captureFrame;
    video.onloadeddata = () => {
      if (video.currentTime === 0.1) {
        captureFrame();
      } else {
        video.currentTime = 0.1;
      }
    };
    video.onerror = () => {
      console.warn("Failed to load video for canvas poster generation.");
    };
  };
  
  const formRef = useRef<HTMLDivElement>(null);

  // Validate Instagram URL client-side
  const validateUrl = (url: string): boolean => {
    const trimmed = url.trim();
    if (!trimmed) return false;
    const instagramRegex = /^(https?:\/\/)?(www\.)?(instagram\.com)\/(p|reel|reels|share\/reel)\/([A-Za-z0-9_-]+)/;
    return instagramRegex.test(trimmed);
  };

  const handlePaste = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        setInputUrl(text);
        setPasted(true);
        setTimeout(() => setPasted(false), 2000);
      } else {
        setError("Clipboard access restricted. Please paste using Ctrl+V or Cmd+V.");
        setTimeout(() => setError(null), 3000);
      }
    } catch (err) {
      setError("Clipboard access restricted. Please paste using Ctrl+V or Cmd+V.");
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleClear = () => {
    setInputUrl("");
    setError(null);
  };

  const handleDownloadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessResult(null);
    setDownloadSuccess(null);
    setIsPlaying(false);
    setThumbnailError(false);
    setPosterUrl("");

    const targetUrl = inputUrl.trim();
    if (!targetUrl) {
      setError("Please paste an Instagram Reel URL first.");
      return;
    }

    if (!validateUrl(targetUrl)) {
      setError("Unable to fetch this reel. Try another public reel.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: targetUrl }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessResult(data);
        if (data.selectedQuality) {
          setSelectedQuality(data.selectedQuality);
        }
        setSelectedFormat("mp4");
        if (data.thumbnail) {
          setPosterUrl(data.thumbnail);
        } else if (data.videoUrl) {
          generateCanvasPoster(data.videoUrl);
        }
      } else {
        setError(data.error || "Unable to fetch this reel. Try another public reel.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to fetch this reel. Try another public reel.");
    } finally {
      setIsLoading(false);
    }
  };

  // Safe file downloader using the proper backend proxy stream download
  const triggerFileDownload = async () => {
    if (!successResult) return;

    setIsDownloadingFile(true);
    setError(null);
    setDownloadSuccess(null);

    const targetUrl = inputUrl.trim();

    try {
      setDownloadSuccess("Contacting secure download engine...");

      // Send the requested POST payload to /api/download as per specifications
      const response = await fetch("/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: targetUrl,
          quality: selectedQuality,
          format: selectedFormat
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to download this reel with selected settings.");
      }

      setDownloadSuccess("Packaging direct download stream...");

      // Fetch file blob from proxy
      const downloadResponse = await fetch(data.downloadUrl, {
        method: "GET",
      });

      if (!downloadResponse.ok) {
        throw new Error("Unable to stream selected quality configuration. Please try again.");
      }

      const blob = await downloadResponse.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const tempAnchor = document.createElement("a");
      tempAnchor.href = blobUrl;
      const cleanTitle = successResult.title ? successResult.title.toLowerCase().replace(/[^a-z0-9]+/g, "_") : "instagram_reel";
      tempAnchor.download = `${cleanTitle}_${selectedQuality}.${selectedFormat}`;
      
      document.body.appendChild(tempAnchor);
      tempAnchor.click();
      document.body.removeChild(tempAnchor);
      URL.revokeObjectURL(blobUrl);

      setDownloadSuccess("Download completed successfully!");
      setTimeout(() => setDownloadSuccess(null), 4000);

    } catch (err: any) {
      console.error("Proxy download failed:", err);
      setDownloadSuccess(null);
      setError(err.message || "Failed to download with selected configuration.");
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } finally {
      setIsDownloadingFile(false);
    }
  };

  const handleCopyVideoUrl = () => {
    if (successResult?.videoUrl) {
      navigator.clipboard.writeText(successResult.videoUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Helper to parse duration string (e.g. "0:34") into total seconds
  const getDurationSeconds = (): number => {
    if (!successResult || !successResult.duration) return 30;
    const parts = successResult.duration.split(":");
    if (parts.length === 2) {
      return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    return 30;
  };

  const durationSec = getDurationSeconds();
  const currentQualities = successResult?.qualities || DEFAULT_QUALITIES;

  // Selected quality configuration object
  const currentQualityObj = currentQualities.find((q) => q.id === selectedQuality) || currentQualities[2];

  // Dynamically calculate estimated size
  const getEstimatedSize = () => {
    if (selectedFormat === "mp3" || selectedFormat === "m4a") {
      return `~${(durationSec * 0.016).toFixed(1)} MB`;
    }
    switch (selectedQuality) {
      case "360p":
        return `~${(durationSec * 0.06).toFixed(1)} MB`;
      case "480p":
        return `~${(durationSec * 0.12).toFixed(1)} MB`;
      case "720p":
        return `~${(durationSec * 0.25).toFixed(1)} MB`;
      case "1080p":
        return `~${(durationSec * 0.45).toFixed(1)} MB`;
      case "original":
      default:
        return `~${(durationSec * 0.38).toFixed(1)} MB`;
    }
  };

  const getResolutionDisplay = () => {
    if (selectedFormat === "mp3" || selectedFormat === "m4a") {
      return "Audio Only";
    }
    return currentQualityObj?.resolution || "Original Resolution";
  };

  const isAudioOnly = selectedFormat === "mp3" || selectedFormat === "m4a";

  return (
    <section
      id="downloader"
      className="relative min-h-0 md:min-h-screen flex flex-col justify-center items-center pt-20 pb-12 md:pt-28 md:pb-20 px-4 overflow-hidden"
    >
      {/* Background Ornaments */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[45vw] h-[45vw] rounded-full radial-glow pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[45vw] h-[45vw] rounded-full radial-glow-cyan pointer-events-none" />
        {/* Subtle Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      </div>

      <div className="w-full max-w-5xl mx-auto z-10 text-center flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 md:px-3.5 md:py-1.5 rounded-full border border-cosmic-purple/30 bg-cosmic-purple/10 text-cosmic-purple text-[10px] md:text-xs font-semibold uppercase tracking-wider mb-3 md:mb-6 shadow-[0_0_15px_rgba(139,92,246,0.1)]"
        >
          <Video className="w-3 h-3 md:w-3.5 md:h-3.5" /> Premium Quality Downloader
        </motion.div>

        {/* Hero Headlines */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-3 md:mb-6 leading-tight max-w-3xl"
        >
          Download Instagram{" "}
          <span className="bg-gradient-to-r from-cosmic-purple via-cosmic-blue to-cosmic-cyan bg-clip-text text-transparent">
            Reels in Ultra HD
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-xl text-slate-300 max-w-2xl mb-6 md:mb-10 font-normal leading-relaxed px-2 md:px-0"
        >
          Save high-quality Instagram videos, original resolutions, and audio directly to your device. Lightning fast speed, premium quality detection.
        </motion.p>

        {/* Input Box Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-3xl mb-6 md:mb-8"
          ref={formRef}
        >
          <form
            onSubmit={handleDownloadSubmit}
            className="p-1 md:p-1.5 rounded-xl md:rounded-2xl glass-panel glass-panel-glow border-cosmic-border/60 shadow-2xl flex flex-col sm:flex-row gap-1.5 md:gap-2 relative group focus-within:border-cosmic-purple/50 transition-all duration-300"
          >
            <div className="flex-1 flex items-center gap-2 md:gap-3 px-2.5 py-2 sm:py-0">
              <Link2 className="w-4.5 h-4.5 md:w-5 md:h-5 text-slate-400 group-focus-within:text-cosmic-purple transition-colors shrink-0" />
              <input
                type="text"
                placeholder="Paste Instagram Reel link here..."
                value={inputUrl}
                onChange={(e) => {
                  setInputUrl(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm md:text-base font-medium"
                id="downloader-input"
              />
              {inputUrl && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-slate-400 hover:text-white transition-colors text-xs px-1.5 py-0.5 rounded-md hover:bg-slate-800"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex gap-1.5 p-1 sm:p-0">
              <button
                type="button"
                onClick={handlePaste}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl border border-slate-700/50 hover:border-slate-600 bg-cosmic-dark/40 hover:bg-cosmic-dark/80 text-slate-200 text-xs md:text-sm font-semibold transition-all shrink-0 active:scale-95"
                id="btn-paste"
              >
                <Clipboard className="w-3.5 h-3.5 text-cosmic-cyan" />
                {pasted ? "Pasted!" : "Paste"}
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="flex-[2] sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 md:px-6 md:py-3.5 rounded-lg md:rounded-xl bg-gradient-to-r from-cosmic-purple via-cosmic-blue to-cosmic-cyan text-white text-xs md:text-sm font-bold tracking-wide shadow-lg hover:shadow-cosmic-purple/20 transition-all disabled:opacity-80 disabled:cursor-not-allowed active:scale-95 shrink-0"
                id="btn-download"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Analyzing Link...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Fetch Details
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 flex items-start gap-2 px-4 py-3 rounded-xl bg-red-950/40 border border-red-500/20 text-red-300 text-sm text-left shadow-lg"
                id="error-banner"
              >
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Message */}
          <AnimatePresence>
            {downloadSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 flex items-start gap-2 px-4 py-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-sm text-left shadow-lg animate-pulse"
                id="success-banner"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="font-medium">{downloadSuccess}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Loader Animating State */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex flex-col items-center gap-4 py-8"
              id="loader-animation"
            >
              <div className="relative flex items-center justify-center w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-cosmic-purple/20 border-t-cosmic-purple animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-cosmic-cyan/20 border-b-cosmic-cyan animate-spin [animation-direction:reverse]" />
                <Video className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-white mb-1">Detecting stream qualities...</h3>
                <p className="text-xs text-slate-400 font-medium">Bypassing constraints, decoding headers & verifying available stream sizes...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Preview Card */}
        <AnimatePresence>
          {successResult && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="w-full max-w-5xl mt-4 rounded-xl md:rounded-2xl glass-panel border-cosmic-border shadow-2xl p-3 md:p-6 text-left relative overflow-hidden"
              id="downloader-preview-card"
            >
              {/* Subtle top light effect */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cosmic-purple via-cosmic-blue to-cosmic-cyan" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                
                {/* 1. Video Preview Area (lg:col-span-4) */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="w-full relative rounded-xl overflow-hidden aspect-[9/16] bg-slate-900 shadow-md group border border-cosmic-border">
                    {/* Hidden image to verify if thumbnail URL fails to load */}
                    {successResult.thumbnail && !thumbnailError && (
                      <img
                        src={successResult.thumbnail}
                        className="hidden"
                        onError={() => {
                          setThumbnailError(true);
                          if (successResult.videoUrl) {
                            generateCanvasPoster(successResult.videoUrl);
                          }
                        }}
                        referrerPolicy="no-referrer"
                        alt=""
                      />
                    )}

                    {successResult.videoUrl ? (
                      <div className="w-full h-full relative">
                        <video
                          ref={videoRef}
                          src={successResult.videoUrl}
                          poster={posterUrl || successResult.thumbnail || undefined}
                          controls
                          playsInline
                          onPlay={() => setIsPlaying(true)}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full relative">
                        {posterUrl || successResult.thumbnail ? (
                          <img
                            src={posterUrl || successResult.thumbnail}
                            alt={successResult.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-cosmic-dark/95 via-slate-900 to-cosmic-dark/95 p-4 text-center">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cosmic-purple/20 to-cosmic-cyan/10 flex items-center justify-center border border-cosmic-border/80 shadow-[0_0_20px_rgba(139,92,246,0.15)] mb-4">
                              <Film className="w-8 h-8 text-cosmic-purple animate-pulse" />
                            </div>
                            <span className="text-cosmic-purple text-[10px] md:text-xs font-extrabold uppercase tracking-widest bg-cosmic-purple/10 border border-cosmic-purple/20 px-2.5 py-0.5 rounded-full mb-3">
                              Media Loaded
                            </span>
                            <h4 className="text-sm font-bold text-white tracking-wide max-w-[200px] line-clamp-2">
                              {successResult.title || "Instagram Reel"}
                            </h4>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                      <p className="text-sm font-semibold text-white drop-shadow-md mb-1 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        {successResult.author || "@instagram_user"}
                      </p>
                    </div>
                  </div>

                  {/* Summary Stats Row */}
                  <div className="flex justify-around items-center p-3 rounded-xl bg-cosmic-card/50 border border-cosmic-border/60 text-xs">
                    <div className="flex flex-col items-center">
                      <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Duration</span>
                      <span className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cosmic-cyan" />
                        {successResult.duration || "0:30"}
                      </span>
                    </div>
                    <div className="h-6 w-[1px] bg-cosmic-border/60" />
                    <div className="flex flex-col items-center">
                      <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Est. Size</span>
                      <span className="text-sm font-mono font-bold text-cosmic-cyan mt-0.5 flex items-center gap-1">
                        <HardDrive className="w-3.5 h-3.5 text-cosmic-cyan" />
                        {getEstimatedSize()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Selection Settings (lg:col-span-8) */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                  
                  {/* Text Header Info */}
                  <div>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-xs md:text-sm mb-1.5">
                      <CheckCircle className="w-3.5 h-3.5" /> Media analyzed successfully
                    </div>
                    <h3 className="text-base md:text-2xl font-bold text-white mb-1.5 tracking-tight line-clamp-2">
                      {successResult.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-400 font-medium">
                      Select your resolution properties and container format to output:
                    </p>
                  </div>

                  {/* PREMIUM QUALITY CARD CHOICES */}
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-300 mb-3 flex items-center gap-1.5">
                      <Film className="w-4 h-4 text-cosmic-purple" />
                      1. Resolution & Stream Quality
                    </h4>

                    {isAudioOnly ? (
                      <div className="p-4 rounded-xl bg-cosmic-purple/5 border border-cosmic-purple/20 text-slate-300 text-sm flex items-center gap-3">
                        <Music className="w-5 h-5 text-cosmic-purple shrink-0 animate-pulse" />
                        <div>
                          <p className="font-bold text-white">Audio Extractor Mode Active</p>
                          <p className="text-xs text-slate-400 mt-0.5">We extract high-fidelity stereo audio stream at maximum quality. Resolution selection is only for video containers.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-2.5">
                        {currentQualities.map((qual) => {
                          const isSelected = selectedQuality === qual.id;
                          const isAvailable = qual.available;

                          return (
                            <motion.button
                              whileHover={isAvailable ? { y: -2, scale: 1.01 } : {}}
                              whileTap={isAvailable ? { scale: 0.98 } : {}}
                              key={qual.id}
                              type="button"
                              onClick={() => isAvailable && setSelectedQuality(qual.id)}
                              className={`relative flex flex-col justify-between p-2 md:p-3 rounded-lg md:rounded-xl border text-left transition-all ${
                                !isAvailable
                                  ? "bg-cosmic-dark/20 border-slate-800/40 text-slate-600 opacity-60 cursor-not-allowed"
                                  : isSelected
                                  ? "bg-cosmic-purple/15 border-cosmic-purple text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                                  : "bg-cosmic-card/70 border-cosmic-border text-slate-400 hover:border-slate-700 hover:text-slate-300 hover:bg-cosmic-card"
                              }`}
                            >
                              {/* Header Badge & Selected Check */}
                              <div className="flex justify-between items-start gap-1 mb-1.5 md:mb-2">
                                <span className={`text-[8px] md:text-[9px] font-extrabold uppercase px-1 md:px-1.5 py-0.5 rounded ${
                                  !isAvailable 
                                    ? "bg-slate-800 text-slate-500" 
                                    : isSelected 
                                    ? "bg-cosmic-purple text-white" 
                                    : "bg-cosmic-dark text-slate-400"
                                }`}>
                                  {qual.badge}
                                </span>
                                {isSelected && isAvailable && (
                                  <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-cosmic-purple" />
                                )}
                              </div>

                              {/* Resolution & Label */}
                              <div>
                                <span className="text-xs md:text-sm font-black tracking-tight block">
                                  {qual.id === "original" ? "Original" : qual.id}
                                </span>
                                <span className="text-[9px] md:text-[10px] text-slate-400 block mt-0.5">
                                  {qual.id === "original" ? "Source" : qual.resolution}
                                </span>
                              </div>

                              {/* Size/Status text */}
                              <div className="mt-2 md:mt-3 pt-1.5 md:pt-2 border-t border-cosmic-border/40 text-[9px] md:text-[10px] font-mono flex justify-between">
                                <span className={isSelected ? "text-cosmic-cyan" : "text-slate-500"}>
                                  {isAvailable ? qual.size : "Not available"}
                                </span>
                                {qual.fps && isAvailable && (
                                  <span className="text-slate-500">{qual.fps}F</span>
                                )}
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* FORMAT SELECTION SECTION */}
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-300 mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-cosmic-cyan" />
                      2. Choose Container Format
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      {/* Video Formats Block */}
                      <div className="p-2.5 md:p-3.5 rounded-lg md:rounded-xl bg-cosmic-dark/30 border border-cosmic-border/60">
                        <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                          🎬 Video Container
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {["mp4", "webm"].map((fmt) => {
                            const isSelected = selectedFormat === fmt;
                            return (
                              <button
                                key={fmt}
                                type="button"
                                onClick={() => {
                                  setSelectedFormat(fmt);
                                }}
                                className={`flex items-center justify-between px-2.5 py-2 md:px-3.5 md:py-3 rounded-lg border text-xs md:text-sm font-extrabold transition-all uppercase ${
                                  isSelected
                                    ? "bg-cosmic-cyan/15 border-cosmic-cyan text-white shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                                    : "bg-cosmic-card/50 border-cosmic-border text-slate-400 hover:border-slate-700 hover:text-slate-300"
                                }`}
                              >
                                <span>{fmt}</span>
                                <span className="text-[8px] md:text-[9px] font-normal font-mono opacity-80 normal-case hidden min-[360px]:inline">
                                  {fmt === "mp4" ? "MP4 video" : "WebM format"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Audio Only Block */}
                      <div className="p-2.5 md:p-3.5 rounded-lg md:rounded-xl bg-cosmic-dark/30 border border-cosmic-border/60">
                        <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                          🎵 Audio Only Extraction
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {["mp3", "m4a"].map((fmt) => {
                            const isSelected = selectedFormat === fmt;
                            return (
                              <button
                                key={fmt}
                                type="button"
                                onClick={() => {
                                  setSelectedFormat(fmt);
                                }}
                                className={`flex items-center justify-between px-2.5 py-2 md:px-3.5 md:py-3 rounded-lg border text-xs md:text-sm font-extrabold transition-all uppercase ${
                                  isSelected
                                    ? "bg-cosmic-cyan/15 border-cosmic-cyan text-white shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                                    : "bg-cosmic-card/50 border-cosmic-border text-slate-400 hover:border-slate-700 hover:text-slate-300"
                                }`}
                              >
                                <span>{fmt}</span>
                                <span className="text-[8px] md:text-[9px] font-normal font-mono opacity-80 normal-case hidden min-[360px]:inline">
                                  {fmt === "mp3" ? "MP3 Audio" : "M4A Audio"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* PREMIUM SUMMARY BANNER & DOWNLOAD BUTTONS */}
                  <div className="mt-2 pt-3 md:pt-4 border-t border-cosmic-border flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
                    
                    <div className="w-full md:w-auto text-left">
                      <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">Target Package Settings</p>
                      <p className="text-xs md:text-sm font-semibold text-white mt-0.5 md:mt-1">
                        Container: <span className="text-cosmic-cyan uppercase font-bold">{selectedFormat}</span>
                        {!isAudioOnly && (
                          <>
                            {" "}• Quality: <span className="text-cosmic-purple font-bold uppercase">{selectedQuality}</span>
                          </>
                        )}
                        {" "}• Size: <span className="text-emerald-400 font-mono font-bold">{getEstimatedSize()}</span>
                      </p>
                    </div>

                    <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2 md:gap-2.5 shrink-0">
                      <button
                        onClick={handleCopyVideoUrl}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 md:px-5 md:py-3 rounded-lg md:rounded-xl border border-cosmic-border bg-cosmic-card hover:bg-slate-800 text-slate-200 text-xs md:text-sm font-bold transition-all active:scale-[0.99]"
                        id="btn-copy-preview-link"
                      >
                        <Clipboard className="w-3.5 h-3.5 text-cosmic-cyan" />
                        {copiedLink ? "Copied Link!" : "Copy Source URL"}
                      </button>

                      <button
                        onClick={triggerFileDownload}
                        disabled={isDownloadingFile}
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 md:px-7 md:py-3.5 rounded-lg md:rounded-xl bg-gradient-to-r from-cosmic-purple to-cosmic-blue hover:from-cosmic-purple/90 hover:to-cosmic-blue/90 text-white text-xs md:text-sm font-extrabold tracking-wide transition-all hover:shadow-lg hover:shadow-cosmic-purple/20 hover:scale-[1.01] active:scale-[0.99] ${
                          isDownloadingFile ? "opacity-75 cursor-not-allowed" : ""
                        }`}
                        id="btn-trigger-download"
                      >
                        {isDownloadingFile ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Downloading to Device...
                          </>
                        ) : (
                          <>
                            <Download className="w-4.5 h-4.5 animate-pulse" />
                            Download Package
                          </>
                        )}
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
