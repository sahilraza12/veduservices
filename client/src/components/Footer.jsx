import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  UsersRound,
  Camera,
  BriefcaseBusiness,
  CirclePlay,
} from "lucide-react";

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
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToHomeSection = (sectionId) => {
    const scroll = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    };

    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scroll, 150);
      return;
    }

    scroll();
  };

  const quickLinks = [
    { name: "Home", section: "home" },
    { name: "Courses & Streams", section: "courses" },
    { name: "Online Study", section: "online-study" },
    { name: "About Us", section: "about" },
    { name: "Contact Guidance", section: "contact" },
  ];

  const popularStreams = [
    "Medical Sciences (MBBS / BDS)",
    "Engineering (B.Tech / M.Tech)",
    "Management (BBA / MBA)",
    "Law (BA LL.B / LL.M)",
    "Physiotherapy & Para-Medical",
  ];

  const socials = [
    { icon: UsersRound, href: "#", label: "Facebook" },
    { icon: Camera, href: "#", label: "Instagram" },
    { icon: BriefcaseBusiness, href: "#", label: "LinkedIn" },
    { icon: CirclePlay, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-slate-50 dark:bg-[#030712] text-slate-700 dark:text-slate-300 overflow-hidden transition-colors duration-300 border-t border-slate-200 dark:border-white/10">
      {/* Top Glowing Gradient Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

      {/* Subtle Ambient Orbs (Only prominent in Dark Mode, super soft in Day Mode) */}
      <div className="absolute -bottom-32 -left-24 w-80 h-80 bg-sky-400/10 dark:bg-sky-500/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -top-24 right-0 w-72 h-72 bg-amber-400/10 dark:bg-amber-500/10 rounded-full blur-[110px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand Info & Socials */}
          <motion.div variants={itemVariants} className="lg:col-span-4 space-y-5">
            <a
              href="/#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToHomeSection("home");
              }}
              className="inline-flex items-center gap-3 group"
            >
              <img
                src="/Artboard-2_2@4x.png"
                alt=""
                className="w-11 h-11 object-contain group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-xl font-extrabold text-slate-900 dark:text-white block leading-none tracking-tight">
                  V EDUCATION
                </span>
                <span className="text-[11px] font-bold tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase mt-1 block">
                  Services
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              <span className="text-slate-900 dark:text-slate-100 font-semibold">
                Learn. Grow. Succeed.
              </span>{" "}
              Empowering students with personalized career counseling and direct admission
              guidance for top UGC &amp; NMC approved universities across India.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {socials.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 shadow-xs flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400/60 hover:bg-amber-50 dark:hover:bg-amber-400/10 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={`/#${link.section}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToHomeSection(link.section);
                    }}
                    className="group inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white font-medium transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 group-hover:bg-amber-500 dark:group-hover:bg-amber-400 transition-colors" />
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Popular Streams */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider mb-5">
              Top Streams
            </h4>
            <ul className="space-y-3 text-sm">
              {popularStreams.map((stream) => (
                <li key={stream}>
                  <a
                    href="/#courses"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToHomeSection("courses");
                    }}
                    className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 font-medium transition-colors"
                  >
                    <span>{stream}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Get in Touch */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:veduservice1@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-xs hover:border-sky-400/60 dark:hover:border-sky-400/30 hover:shadow-sm transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-500/15 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                    veduservice1@gmail.com
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="/#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToHomeSection("contact");
                  }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-xs hover:border-amber-400/60 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Admission Helpline Available
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-2.5 px-1 pt-1">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
                  Career Counseling &amp; University Admissions Support Across India
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Copyright Bar — Crisp Light in Day Mode, Deep Dark in Night Mode */}
      <div className="relative z-10 border-t border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-950/90 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <p className="font-medium">
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-900 dark:text-white font-bold">
              V Education Services
            </span>
            . All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="/#about"
              onClick={(event) => {
                event.preventDefault();
                scrollToHomeSection("about");
              }}
              className="font-medium text-slate-700 dark:text-slate-400 hover:text-sky-600 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToHomeSection("contact");
              }}
              className="font-medium text-slate-700 dark:text-slate-400 hover:text-sky-600 dark:hover:text-white transition-colors"
            >
              Terms of Service
            </a>

            {/* Spring Animated Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Back to top"
              className="p-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md shadow-amber-500/25 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}