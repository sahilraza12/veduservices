import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Search,
  MapPin,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Building2,
} from "lucide-react";
import {
  partnerUniversities,
  universityFilters,
} from "../data/universitiesData";

export default function UniversitiesPage({ onApplyClick }) {
  const [selectedStream, setSelectedStream] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUniversities = partnerUniversities.filter((uni) => {
    const matchesStream =
      selectedStream === "All" || uni.streams.includes(selectedStream);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      uni.name.toLowerCase().includes(q) ||
      uni.location.toLowerCase().includes(q) ||
      uni.state.toLowerCase().includes(q) ||
      uni.streams.some((s) => s.toLowerCase().includes(q));
    return matchesStream && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f7f8ff] dark:bg-[#070b18] text-slate-900 dark:text-slate-100 pt-28 pb-24 relative overflow-hidden transition-colors duration-300">
      {/* Ambient Glows */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-slate-300 mb-5 shadow-xs">
            <Link
              to="/"
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-600 dark:text-amber-400">
              Our Universities
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Partner{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              Universities
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Explore UGC, AICTE, and NAAC-accredited top Indian universities
            offering spot admissions, merit scholarships, and online degrees.
          </p>
        </motion.div>

        {/* Search & Stream Filter Bar */}
        <div className="max-w-4xl mx-auto mb-12 space-y-5">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search university name, city (e.g. Punjab, Noida), or stream..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 shadow-sm focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {universityFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedStream(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedStream === filter
                    ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/20"
                    : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-sky-400/50"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Universities Grid */}
        {filteredUniversities.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-white/10">
            <Building2 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              No universities matched your search. Try another filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredUniversities.map((uni, idx) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="premium-card group rounded-3xl bg-white/90 dark:bg-[#11182a]/90 border border-slate-200/80 dark:border-white/10 overflow-hidden shadow-[0_16px_40px_-28px_rgba(79,70,229,0.35)] hover:shadow-[0_22px_50px_-24px_rgba(79,70,229,0.38)] hover:border-indigo-400/40 flex flex-col"
              >
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={uni.image}
                    alt={uni.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    {uni.accreditation}
                  </span>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-1.5 text-xs font-medium text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{uni.location}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                    {uni.name}
                  </h3>

                  {/* Streams */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {uni.streams.map((stream) => (
                      <span
                        key={stream}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {stream}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2 flex-1">
                    {uni.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => onApplyClick(`Admission Inquiry - ${uni.name}`)}
                    className="mt-6 w-full py-3 px-4 rounded-xl bg-slate-950 dark:bg-white/10 hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-500 text-white hover:text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Get Fee Structure &amp; Apply</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
