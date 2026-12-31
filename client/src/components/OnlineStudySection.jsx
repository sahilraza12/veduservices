import { motion } from "framer-motion";
import { Laptop, Clock, Award, ArrowRight } from "lucide-react";

export default function OnlineStudySection({ onApplyClick }) {
  const features = [
    {
      icon: Laptop,
      title: "Learn Anywhere",
      desc: "100% digital classes & LMS access",
      color: "text-sky-400 bg-sky-500/15",
    },
    {
      icon: Clock,
      title: "Self-Paced",
      desc: "Flexible schedules for working learners",
      color: "text-amber-400 bg-amber-500/15",
    },
    {
      icon: Award,
      title: "UGC Entitled",
      desc: "Fully recognized online degrees",
      color: "text-emerald-400 bg-emerald-500/15",
    },
  ];

  return (
    <section
      id="online-study"
      className="relative py-24 bg-[#050A18] border-t border-white/5 overflow-hidden"
    >
      <div className="ambient-orb absolute -left-24 bottom-0 w-96 h-96 bg-indigo-500/14 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
              Flexible Digital Degrees
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Online Study,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
                Without Limits
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              <strong className="text-white">Online study</strong> is a flexible and
              accessible way of learning through the internet. Take courses anytime,
              anywhere using digital devices—combining self-paced learning, cost savings,
              and top university degrees for students and working professionals.
            </p>

            {/* Bento Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {features.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="premium-card p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/35"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${item.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="font-bold text-white text-sm">{item.title}</p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onApplyClick("Online Study Program")}
                className="group bg-white text-slate-950 hover:bg-amber-400 font-bold px-7 py-3.5 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg"
              >
                Explore Online Programs
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85"
                alt="Student studying online on laptop"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}