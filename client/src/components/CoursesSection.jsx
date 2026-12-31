import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { courseStreams } from "../data/coursesData";

export default function CoursesSection({ onApplyClick }) {
  const [activeTab, setActiveTab] = useState(courseStreams[0].id);

  const activeStream =
    courseStreams.find((stream) => stream.id === activeTab) || courseStreams[0];

  return (
    <section
      id="courses"
      className="relative py-24 bg-[#070b18] overflow-hidden border-t border-white/5"
    >
      {/* Subtle Ambient Glow */}
      <div className="ambient-orb absolute top-1/3 right-0 w-[420px] h-[420px] bg-indigo-500/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            11+ Academic Streams
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Explore courses tailored for your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              dream career
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Pick what suits you best and start your learning journey with expert admission guidance.
          </p>
        </motion.div>

        {/* Interactive Dark Glass Tabs */}
        <div className="bg-white/[0.03] backdrop-blur-2xl rounded-2xl border border-white/10 p-2 mb-10 shadow-[0_18px_50px_-42px_rgba(99,102,241,0.8)]">
          <div className="flex flex-wrap justify-center gap-1.5">
            {courseStreams.map((stream) => {
              const isActive = stream.id === activeTab;
              return (
                <button
                  key={stream.id}
                  onClick={() => setActiveTab(stream.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/20"
                      : "text-slate-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {stream.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Stream Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStream.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-x-16 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Image */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full overflow-hidden group">
                <img
                  src={activeStream.image}
                  alt={activeStream.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent flex items-end p-6 sm:p-8">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold mb-2.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      {activeStream.courses.length} Programs Available
                    </span>
                    <h3 className="theme-image-copy text-2xl sm:text-3xl font-extrabold text-white">
                      {activeStream.category}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Right Program List */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {activeStream.tagline}
                  </h4>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeStream.courses.map((course, index) => (
                      <li
                        key={index}
                        className="premium-card flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-indigo-400/40 hover:bg-white/[0.07]"
                      >
                        <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                        <div className="text-sm text-slate-300 leading-snug">
                          <span className="font-bold text-white block">
                            {course.code}
                          </span>
                          <span className="text-xs text-slate-400">{course.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm sm:text-base text-slate-400 leading-relaxed">
                    {activeStream.description}
                  </p>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm text-slate-400">
                    Need eligibility, fees &amp; scholarship details?
                  </span>
                  <button
                    onClick={() => onApplyClick(activeStream.category)}
                    className="group bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}