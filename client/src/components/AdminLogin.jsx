import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { loginAdmin } from "../services/api";

export default function AdminLogin({ onLoginSuccess }) {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await loginAdmin(credentials);
      const jwtToken = res.data.token;
      localStorage.setItem("vedu_admin_token", jwtToken);
      onLoginSuccess(jwtToken);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7ff] dark:bg-[#080d1d] flex items-center justify-center px-4 pt-24 pb-12 sm:px-6 relative overflow-hidden transition-colors duration-300">
      {/* Modern Ambient Background */}
      <div className="absolute -top-36 -left-32 w-[30rem] h-[30rem] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-32 w-[32rem] h-[32rem] bg-cyan-400/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.28] dark:opacity-[0.12] pointer-events-none [background-image:linear-gradient(to_right,#818cf8_1px,transparent_1px),linear-gradient(to_bottom,#818cf8_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl bg-white/95 dark:bg-[#10182b]/95 backdrop-blur-2xl rounded-[1.75rem] border border-white/80 dark:border-white/10 shadow-[0_24px_80px_-28px_rgba(79,70,229,0.35)] overflow-hidden grid grid-cols-1 xl:grid-cols-12"
      >
        {/* Left Side: Cinematic Visual & Brand Showcase */}
        <div className="hidden xl:flex xl:col-span-5 relative flex-col justify-between p-8 bg-[#0b1024] text-white overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85"
            alt="University Campus"
            className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#111936]/95 via-[#17105e]/75 to-[#312e81]/90" />
          <div className="absolute top-[-18%] right-[-18%] w-72 h-72 rounded-full border border-cyan-300/20" />
          <div className="absolute top-[-10%] right-[-10%] w-52 h-52 rounded-full border border-cyan-300/15" />

          {/* Top Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <img
              src="/Artboard-2_2@4x.png"
              alt="V Education Services"
              className="w-11 h-11 object-contain rounded-xl bg-white/10 p-1 border border-white/15"
            />
            <div>
              <span className="text-lg font-extrabold tracking-tight block leading-none">
                V EDUCATION
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-cyan-300 uppercase mt-1.5 block">
                Counselor Desk
              </span>
            </div>
          </div>

          {/* Center Editorial Message */}
          <div className="relative z-10 space-y-4 my-auto py-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-300/10 border border-cyan-200/20 backdrop-blur-md text-xs font-semibold text-cyan-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admissions Control Center</span>
            </div>
            <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight tracking-tight">
              Manage every student enquiry with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300">
                clarity &amp; speed.
              </span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Track incoming admission leads, update counseling status in real time, and
              keep your entire 2026 batch pipeline organized in one place.
            </p>
          </div>

          {/* Bottom Security Badge */}
          <div className="relative z-10 flex items-center gap-3 pt-6 border-t border-white/15 text-xs text-slate-300">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/15 flex items-center justify-center text-cyan-300 shrink-0 border border-cyan-300/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>JWT Protected Workspace • Authorized Counselors Only</span>
          </div>
        </div>

        {/* Right Side: Clean Modern Form */}
        <div className="xl:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors mb-8 w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Website
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Enter your admin credentials to access the enquiries dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="admin@veducationservices.com"
                  value={credentials.email}
                  onChange={(e) =>
                    setCredentials({ ...credentials, email: e.target.value })
                  }
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#f8faff] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm"
                />
              </div>
            </div>

            {/* Password Input with Toggle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-[#f8faff] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-2.5 rounded-xl"
              >
                {error}
              </motion.p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl shadow-[0_14px_30px_-12px_rgba(79,70,229,0.75)] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm mt-2"
            >
              <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
