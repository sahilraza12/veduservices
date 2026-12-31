import { motion } from "framer-motion";
import {
  Compass,
  ClipboardCheck,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Discover Your Path",
    text: "Explore streams, career options and universities that match your goals.",
    accent: "text-cyan-300 bg-cyan-400/10 border-cyan-300/20",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Get Expert Guidance",
    text: "A dedicated counselor helps with eligibility, fees and application strategy.",
    accent: "text-violet-300 bg-violet-400/10 border-violet-300/20",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Secure Your Admission",
    text: "Complete your documentation and enrollment with end-to-end support.",
    accent: "text-emerald-300 bg-emerald-400/10 border-emerald-300/20",
  },
];

export default function JourneySection({ onApplyClick }) {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden border-t border-white/5 bg-[#070b18]">
      <div className="journey-grid absolute inset-0 pointer-events-none opacity-35" />
      <div className="ambient-orb absolute right-[8%] top-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-300/15 bg-indigo-400/[0.08] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
              Your Admission Journey
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              From ambition to{" "}
              <span className="gradient-text-shimmer bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                enrollment
              </span>
            </h2>
          </div>

          <button
            onClick={() => onApplyClick("")}
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-bold text-white hover:border-indigo-300/35 hover:bg-indigo-400/10"
          >
            Start a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="journey-line absolute left-[16.66%] right-[16.66%] top-16 hidden h-px lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="premium-card relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0d1428]/90 p-6 sm:p-7"
              >
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
                <div className="mb-7 flex items-start justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${step.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-[0.18em] text-slate-500">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white">{step.title}</h3>
                <p className="mt-3 min-h-12 text-sm leading-relaxed text-slate-400">
                  {step.text}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-5 text-xs font-bold text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Counselor-assisted
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
