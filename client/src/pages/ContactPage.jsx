import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { courseStreams } from "../data/coursesData";
import { submitEnquiry } from "../services/api";

const LOCATION_URL =
  "https://www.google.co.in/maps/place/V+Education+Services+:+Expert+Career+Counselling+in+Khanna/@30.6999087,76.2254553,17z/data=!3m1!4b1!4m6!3m5!1s0x391011108000e0f1:0x48078b7d2fda6cb3!8m2!3d30.6999087!4d76.2280302!16s%2Fg%2F11z5vxw44g?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";
const WHATSAPP_NUMBER = "917986067505";

export default function ContactPage({ selectedCourse = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interestedIn: selectedCourse || "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, interestedIn: selectedCourse }));
    }
  }, [selectedCourse]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const whatsappWindow = window.open("", "_blank");

    try {
      await submitEnquiry(formData);
      const message = `Hello V Education Services,\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nInterested In: ${formData.interestedIn}\nMessage: ${formData.message || "Please guide me."}`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      if (whatsappWindow) {
        whatsappWindow.opener = null;
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.assign(whatsappUrl);
      }
      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        interestedIn: "",
        message: "",
      });
    } catch (err) {
      whatsappWindow?.close();
      setError(
        err.response?.data?.message ||
          (err.code === "ERR_NETWORK"
            ? "Unable to reach the server. Please check your connection and try again."
            : "Something went wrong. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      icon: Mail,
      title: "Email Us",
      value: "veduservice1@gmail.com",
      sub: "We reply within 24 hours",
      href: "mailto:veduservice1@gmail.com",
      external: false,
      color: "text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-500/15",
    },
    {
      icon: Phone,
      title: "Call / Admission Helpline",
      value: "+91 79860 67505",
      sub: "Direct career counseling desk",
      href: "tel:+917986067505",
      external: false,
      color: "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-500/15",
    },
    {
      icon: MapPin,
      title: "Our Office",
      value: "V Education Services",
      sub: "Click to view exact location on Google Maps",
      href: LOCATION_URL,
      external: true,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/15",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Mon – Sat: 9:30 AM – 6:30 PM",
      sub: "Sunday: By Appointment",
      href: null,
      external: false,
      color: "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-500/15",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 pt-28 pb-24 relative overflow-hidden transition-colors duration-300">
      {/* Subtle Ambient Glows */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-slate-300 mb-5 shadow-xs">
            <Link
              to="/"
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-600 dark:text-amber-400">Contact</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              Touch
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Have questions about admissions, courses, scholarships, or university
            selection? Reach out to our expert counselors for free 1-on-1 guidance.
          </p>
        </motion.div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              const Wrapper = card.href ? "a" : "div";
              return (
                <Wrapper
                  key={idx}
                  href={card.href || undefined}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 shadow-xs hover:border-sky-400/50 dark:hover:border-sky-400/30 transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {card.title}
                    </p>
                    <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {card.value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {card.sub}
                    </p>
                  </div>
                </Wrapper>
              );
            })}

            {/* Quick Note Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-500/10 to-indigo-500/10 border border-sky-500/20">
              <div className="flex items-center gap-2.5 text-sky-700 dark:text-sky-400 font-bold text-sm mb-2">
                <MessageSquare className="w-4 h-4" />
                <span>Free Admission Counseling</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Upcoming batch starts on{" "}
                <strong className="text-slate-900 dark:text-white">
                  1 April 2026
                </strong>
                . Submit your enquiry today to get university fee structures,
                eligibility details, and scholarship options.
              </p>
            </div>
          </motion.div>

          {/* Right: Full Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="bg-white dark:bg-slate-900/70 backdrop-blur-xl p-7 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/15 shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">
                Fill out the form below and our admission counselor will connect
                with you shortly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-xl">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Thank you for contacting V Education Services. Our counselor
                    will call or email you back shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Email ID *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Interested In *
                      </label>
                      <select
                        required
                        value={formData.interestedIn}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            interestedIn: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="">Select Course / Service</option>
                        {courseStreams.map((stream) => (
                          <option key={stream.id} value={stream.category}>
                            {stream.category}
                          </option>
                        ))}
                        <option value="Career Counselling">
                          Career Counselling
                        </option>
                        <option value="Spot Admission">Spot Admission</option>
                        <option value="Avail Scholarship">
                          Avail Scholarship
                        </option>
                        <option value="Online Study Program">
                          Online Study Program
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                      Message / Query
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Tell us about your preferred course, city, or any specific question..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-3 py-2 rounded-lg">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-60 text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-base"
                  >
                    {loading ? "Submitting..." : "Quick Connect"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
