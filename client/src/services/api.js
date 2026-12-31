import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { submitEnquiry } from "../services/api";

const COURSE_OPTIONS = [
  "Engineering",
  "Medical",
  "Management",
  "Law",
  "Allied Health",
  "Online Study",
  "Other",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interestedIn: "Engineering",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await submitEnquiry(formData);

      // submitEnquiry already returns response.data (ApiResponse)
      if (res?.success || res?.statusCode === 201 || res?.data) {
        setStatus({
          type: "success",
          message:
            res?.message ||
            "Thank you! Your enquiry has been submitted. Our counselor will call you shortly.",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          interestedIn: "Engineering",
        });
      } else {
        setStatus({
          type: "error",
          message: res?.message || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-[#0b1120] p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        Contact Us for Guidance
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 mb-6">
        Fill in your details and our counselor will call you back shortly.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          required
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 transition-colors"
        />

        <input
          type="tel"
          name="phone"
          required
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 transition-colors"
        />

        <input
          type="email"
          name="email"
          required
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 transition-colors"
        />

        <select
          name="interestedIn"
          value={formData.interestedIn}
          onChange={handleChange}
          className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
        >
          {COURSE_OPTIONS.map((course) => (
            <option
              key={course}
              value={course}
              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              {course}
            </option>
          ))}
        </select>

        {/* Success / Error Alert */}
        {status.message && (
          <div
            className={`flex items-center gap-2 text-xs font-semibold px-4 py-3 rounded-xl border ${
              status.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
                : "bg-red-500/10 border-red-500/25 text-red-600 dark:text-red-400"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-60 text-slate-950 font-bold py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          <span>{loading ? "Submitting..." : "Quick Connect"}</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
