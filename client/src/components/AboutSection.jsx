import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutSection({ onApplyClick }) {
  return (
    <section
      id="about"
      className="relative py-24 bg-[#070b18] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Brand Emblem Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-10 sm:p-12 rounded-3xl border border-white/15 shadow-2xl text-center max-w-sm w-full overflow-hidden">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 bg-sky-500/20 rounded-full blur-[70px] pointer-events-none" />

              <div className="relative z-10">
                <img
                  src="/Artboard-2_2@4x.png"
                  alt="V Education Services logo"
                  className="w-24 h-24 mx-auto object-contain mb-6"
                />
                <h3 className="text-2xl font-extrabold text-white tracking-tight">
                  V EDUCATION SERVICES
                </h3>
                <p className="mt-2 text-xs font-bold tracking-[0.25em] text-amber-400 uppercase">
                  LEARN. GROW. SUCCEED.
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-3xl font-extrabold text-white">11+</p>
                    <p className="text-xs text-slate-400 mt-1">Career Streams</p>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-amber-400">100%</p>
                    <p className="text-xs text-slate-400 mt-1">Admission Support</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right About Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-wider">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Empowering Students for a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                Brighter Future
              </span>
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              At <strong className="text-white">V Education Services</strong>, we are
              dedicated to empowering students with the right educational opportunities to
              shape their future. We connect aspiring learners with top universities and
              colleges, guiding them through the admission process and helping them choose
              the right career path.
            </p>
            <p className="text-base text-slate-400 leading-relaxed">
              Our expert counseling, course recommendations, and personalized support ensure
              students make informed decisions that align with their career goals. Whether
              it's medical, engineering, business, or creative fields, we provide end-to-end
              assistance to help students achieve academic excellence.
            </p>
            <p className="text-base font-semibold text-white">
              Join us in turning your aspirations into reality!
            </p>

            <div className="pt-3">
              <button
                onClick={() => onApplyClick("")}
                className="group bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                Start Your Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}