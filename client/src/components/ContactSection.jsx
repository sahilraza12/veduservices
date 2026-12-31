import { useState, useEffect } from "react";
import { Send, CheckCircle2, Compass, HeartHandshake, MessageCircle } from "lucide-react";
import { courseStreams } from "../data/coursesData";
import { submitEnquiry } from "../services/api";

export default function ContactSection({ selectedCourse }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interestedIn: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, interestedIn: selectedCourse }));
    }
  }, [selectedCourse]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { name, phone, email, interestedIn } = formData;
    const whatsappUrl = `https://wa.me/917986067505?text=${encodeURIComponent(
      `Hello V Education Services,\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nInterested In: ${interestedIn}\n\nPlease guide me.`
    )}`;

    const whatsappWindow = window.open("", "_blank");

    try {
      await submitEnquiry({
        ...formData,
        source: "Website Contact Form",
      });

      setLastWhatsappUrl(whatsappUrl);
      setSubmitted(true);
      setFormData({ name: "", phone: "", email: "", interestedIn: "" });

      if (whatsappWindow) {
        whatsappWindow.opener = null;
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.assign(whatsappUrl);
      }
    } catch (err) {
      whatsappWindow?.close();
      console.error("Enquiry submit error:", err);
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

  return (
    <section
      id="contact"
      className="relative py-24 bg-slate-50 dark:bg-[#050A18] border-t border-slate-200 dark:border-white/5 overflow-hidden transition-colors duration-300"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Column 1: Who We Are Highlights */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Your Bridge to{" "}
              <span className="text-sky-600 dark:text-sky-400">
                Higher Education
              </span>
            </h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/15 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    Right University Match
                  </strong>
                  We guide students in discovering the best UG &amp; PG programs
                  suited to their career goals across reputed universities.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    Personalized Support at Every Step
                  </strong>
                  From course selection to final admission, our counselors make
                  the entire journey smooth and future-focused.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Center Student Photo */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=85"
                alt="University students group"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          {/* Column 3: Contact Form */}
          <div className="lg:col-span-4">
            <div className="bg-white dark:bg-slate-900/75 backdrop-blur-xl p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/15 shadow-xl">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                Contact Us for Guidance
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Fill in your details and our counselor will call you back shortly.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg">
                    Request Received!
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Thank you! Our admission counselor will reach out to you soon.
                  </p>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat on WhatsApp
                    </a>
                  )}
                  <button
                    onClick={() => setSubmitted(false)}
                    className="block mx-auto text-xs font-semibold text-emerald-700 dark:text-emerald-400 underline cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                  />

                  <input
                    type="tel"
                    required
                    placeholder="Contact Number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email ID"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                  />

                  <select
                    required
                    value={formData.interestedIn}
                    onChange={(e) =>
                      setFormData({ ...formData, interestedIn: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-slate-200 focus:outline-none focus:border-sky-500 transition-colors"
                  >
                    <option value="">Interested In</option>
                    {courseStreams.map((stream) => (
                      <option key={stream.id} value={stream.category}>
                        {stream.category}
                      </option>
                    ))}
                    <option value="Online Study Program">
                      Online Study Program
                    </option>
                  </select>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-3 py-2 rounded-lg">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-60 text-slate-950 font-bold py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? "Submitting..." : "Quick Connect"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
