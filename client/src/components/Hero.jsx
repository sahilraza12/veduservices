import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Calendar, ArrowRight, Sparkles, ShieldCheck, Users, Award } from "lucide-react";

const collegeSlides = [
  {
    url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=85",
    label: "Top Engineering & Tech Campuses",
  },
  {
    url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=85",
    label: "Premier University Architecture",
  },
  {
    url: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1920&q=85",
    label: "World-Class Libraries & Research Labs",
  },
  {
    url: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1920&q=85",
    label: "Leading Medical & Management Institutes",
  },
];

export default function Hero({ onApplyClick }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleVisualMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetVisualTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collegeSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#070b18] overflow-hidden pt-28 pb-20"
    >
      {/* Animated Ken Burns Zoom-In Background Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide}
            src={collegeSlides[currentSlide].url}
            alt={collegeSlides[currentSlide].label}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 0.62, scale: 1.14 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 6.5, ease: "linear" },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center brightness-110 saturate-125"
          />
        </AnimatePresence>

        {/* Soft gradients preserve text contrast while keeping the campus image visible. */}
        <div className="hero-background-shade absolute inset-0 bg-gradient-to-r from-[#030712]/85 via-[#030712]/55 to-[#030712]/20" />
        <div className="hero-background-fade absolute inset-0 bg-gradient-to-t from-[#030712]/85 via-transparent to-[#030712]/25" />
      </div>

      {/* Subtle Ambient Glow */}
      <div className="hero-grid absolute inset-0 z-0 pointer-events-none opacity-60" />
      <div className="ambient-orb absolute top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="ambient-orb-delayed absolute bottom-16 right-0 w-80 h-80 bg-cyan-400/10 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Live Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-100">
                Admissions Open for 2026 Batch • Limited Seats
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold text-white tracking-tight leading-[1.08]">
              Boost your{" "}
              <span className="gradient-text-shimmer text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400">
                knowledge
              </span>{" "}
              &amp; build a{" "}
              <span className="gradient-text-shimmer text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300">
                limitless career.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Enroll for expert career guidance and direct admission support across India’s
              top UGC &amp; NMC approved universities. Turn your ambitions into reality.
            </p>

            {/* CTA + Upcoming Batch Box */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onApplyClick("")}
                className="group bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/25 transition-all hover:-translate-y-1 hover:shadow-indigo-500/35 flex items-center justify-center gap-2.5 cursor-pointer text-base"
              >
                Apply Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-slate-900/70 border border-white/15 backdrop-blur-md">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-400">
                  <Calendar className="w-5 h-5" />
                </div>
                {/* <div>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                    Upcoming Batch
                  </p>
                  <p className="text-sm font-bold text-white">Starts 1 April 2026</p>
                </div> */}
              </div>
            </div>

            {/* Trust Row */}
            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                100% Verified Universities
              </span>
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                11+ Career Streams
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                1-on-1 Free Counseling
              </span>
            </div>
          </motion.div>

          {/* Right Foreground Card + Floating Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
            onMouseMove={handleVisualMove}
            onMouseLeave={resetVisualTilt}
          >
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
              className="relative z-10 rounded-[1.75rem] overflow-hidden border border-white/20 shadow-[0_35px_90px_-30px_rgba(15,23,42,0.95)] bg-slate-900/60 backdrop-blur-sm"
            >
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85"
                alt="Students achieving career goals"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/5 to-indigo-950/20" />
              <div className="hero-filmgrain absolute inset-0 opacity-25" />

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/55 px-3 py-2 text-[11px] font-bold text-white backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                </span>
                Live counseling
              </div>

              {/* Current Background Campus Label */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="theme-image-copy text-xs font-semibold text-slate-200 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  {collegeSlides[currentSlide].label}
                </span>
                {/* Slide Dots */}
                <div className="flex items-center gap-1.5">
                  {collegeSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === currentSlide
                          ? "w-6 bg-amber-400"
                          : "w-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-3 absolute -left-8 top-10 bg-slate-900/85 backdrop-blur-xl border border-white/15 p-4 rounded-2xl shadow-2xl"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white leading-none">500+</p>
                <p className="text-xs text-slate-400 mt-1">Partner Colleges</p>
              </div>
            </motion.div>

            {/* Floating Glass Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-3 absolute -right-6 bottom-16 bg-slate-900/85 backdrop-blur-xl border border-white/15 p-4 rounded-2xl shadow-2xl"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white leading-none">10,000+</p>
                <p className="text-xs text-slate-400 mt-1">Students Guided</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-white/10 bg-slate-950/55 backdrop-blur-xl overflow-hidden shadow-[0_20px_60px_-38px_rgba(99,102,241,0.75)]"
        >
          {[
            ["11+", "Career Streams"],
            ["500+", "Partner Colleges"],
            ["10K+", "Students Guided"],
            ["2026", "Admissions Open"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`relative px-4 py-5 sm:px-6 sm:py-6 text-center ${
                index < 3 ? "border-r border-white/10" : ""
              } ${index === 1 ? "max-lg:border-r-0" : ""} ${
                index === 2 ? "max-lg:border-r border-t lg:border-t-0" : ""
              } ${index === 3 ? "border-t lg:border-t-0" : ""}`}
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
              <p className="text-xl sm:text-2xl font-extrabold text-white">{value}</p>
              <p className="mt-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                {label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] py-3"
        >
          <div className="ticker-track flex items-center">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {[
                  "Medical Sciences",
                  "Engineering",
                  "Management",
                  "Law",
                  "Pharmacy",
                  "Nursing",
                  "Online Degrees",
                ].map((item) => (
                  <div key={`${copy}-${item}`} className="flex items-center">
                    <span className="px-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                      {item}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}