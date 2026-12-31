import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import UniversitiesPage from "./pages/UniversitiesPage";

const WHATSAPP_MESSAGE =
  "Hello,\nMy name is ______.\nI am from ______.\nI am interested in ______ college.\nPlease guide me.";
const WHATSAPP_URL = `https://wa.me/917986067505?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function WhatsAppIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.91 11.91 0 0012.06 0C5.47 0 .12 5.35.12 11.94c0 2.1.55 4.15 1.59 5.96L.02 24l6.25-1.64a11.93 11.93 0 005.79 1.48h.01c6.59 0 11.94-5.35 11.94-11.94 0-3.19-1.24-6.19-3.49-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37A9.86 9.86 0 012.14 11.94c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 012.91 7.01c0 5.47-4.45 9.86-9.92 9.86zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function AppContent() {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("veducation-theme") === "light" ? "light" : "dark"
  );
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("veducation-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handlePointerMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 650);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleApplyClick = (courseOrService) => {
    if (courseOrService) {
      setSelectedCourse(courseOrService);
    }
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <div
      data-theme={theme}
      className="min-h-screen flex flex-col bg-[#070b18] text-slate-100 transition-colors duration-300"
    >
      <div className="cursor-spotlight fixed inset-0 z-0 pointer-events-none" />
      <motion.div
        className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 shadow-[0_0_18px_rgba(99,102,241,0.8)]"
        style={{ scaleX: smoothProgress }}
      />
      <Navbar
        onApplyClick={handleApplyClick}
        theme={theme}
        onThemeToggle={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex-grow"
        >
          <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onApplyClick={handleApplyClick}
                selectedCourse={selectedCourse}
              />
              
            }
          />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="/services"
            element={<ServicesPage onApplyClick={handleApplyClick} />}
          />
          <Route
            path="/universities"
            element={<UniversitiesPage onApplyClick={handleApplyClick} />}
          />
          <Route
  path="/contact"
  element={<ContactPage selectedCourse={selectedCourse} />}
/>
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with V Education Services on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_40px_-16px_rgba(37,211,102,0.9)] transition-transform hover:-translate-y-1 hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.85 }}
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-[0_16px_40px_-16px_rgba(79,70,229,0.8)]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}