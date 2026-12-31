import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Compass,
  FileCheck2,
  Building2,
  Award,
  Zap,
  Laptop,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const servicesData = [
  {
    id: "career-counselling",
    title: "Career Counselling",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
    accent: "text-sky-400 bg-sky-500/15 border-sky-500/20",
    intro:
      "Choosing the right career path is a crucial decision that shapes your future. Our expert career counselling services help students and professionals make informed choices by analyzing their skills, interests, and aspirations.",
    listHeading: "Our Services Include:",
    points: [
      "Personalized career assessments and aptitude tests",
      "One-on-one guidance sessions with experienced counsellors",
      "Insights into industry trends and emerging career opportunities",
      "Assistance in selecting the right courses and specializations",
      "Career planning for students and working professionals",
    ],
    closing:
      "With our expert advice, you can confidently take the next step toward a fulfilling career.",
  },
  {
    id: "admission-guidance",
    title: "Admission Guidance",
    icon: FileCheck2,
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=85",
    accent: "text-amber-400 bg-amber-500/15 border-amber-500/20",
    intro:
      "The admission process can be complex, but with the right guidance, you can secure a seat in your desired institution with ease. We provide end-to-end assistance to ensure a smooth admission experience.",
    listHeading: "How We Help:",
    points: [
      "Detailed information on course options and universities",
      "Assistance with application forms and documentation",
      "Guidance on entrance exams and interview preparation",
      "Updates on admission deadlines and important dates",
      "Support for both national and international admissions",
    ],
    closing:
      "Let us simplify your journey to higher education and help you get admitted hassle-free.",
  },
  {
    id: "college-selection",
    title: "College Selection",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85",
    accent: "text-emerald-400 bg-emerald-500/15 border-emerald-500/20",
    intro:
      "Finding the perfect college is essential for your academic and career success. Our experts help students choose institutions that align with their goals, preferences, and budget.",
    listHeading: "Why Choose Us?",
    points: [
      "Expert evaluation of colleges based on rankings and accreditation",
      "Guidance on course selection based on career aspirations",
      "Information on faculty, infrastructure, and placement opportunities",
      "Comparison of fee structures and scholarship availability",
      "Assistance with college application procedures",
    ],
    closing:
      "Make an informed choice and get enrolled in the best institution for your future.",
  },
  {
    id: "avail-scholarship",
    title: "Avail Scholarship",
    icon: Award,
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85",
    accent: "text-purple-400 bg-purple-500/15 border-purple-500/20",
    intro:
      "Education should be accessible to everyone, and financial constraints should never be a barrier. Our scholarship assistance services help students find and apply for the best funding opportunities.",
    listHeading: "What We Offer:",
    points: [
      "Identification of merit-based, need-based, and special-category scholarships",
      "Assistance in preparing strong scholarship applications and essays",
      "Guidance on eligibility criteria and documentation",
      "Support for government, private, and university-sponsored scholarships",
      "Timely updates on scholarship deadlines and requirements",
    ],
    closing:
      "Secure financial aid and make your dream education more affordable!",
  },
  {
    id: "spot-admission",
    title: "Spot Admission",
    icon: Zap,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85",
    accent: "text-orange-400 bg-orange-500/15 border-orange-500/20",
    intro:
      "Skip the long admission process and secure a seat instantly! Our spot admission services provide students with direct entry to top colleges and universities.",
    listHeading: "Benefits of Spot Admission:",
    points: [
      "Fast-track admission process without waiting for long application cycles",
      "Direct interaction with university representatives",
      "Instant confirmation of admission based on eligibility",
      "Guidance on course selection and career prospects",
      "Hassle-free documentation and enrollment support",
    ],
    closing:
      "Take advantage of quick admission opportunities and start your academic journey without delays!",
  },
  {
    id: "distance-online-mode",
    title: "Distance Mode / Online Mode",
    icon: Laptop,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    accent: "text-cyan-400 bg-cyan-500/15 border-cyan-500/20",
    intro:
      "Education should be accessible anytime, anywhere! Our distance education and online learning programs provide flexible, high-quality education for students and professionals who want to advance their careers without attending traditional classrooms.",
    listHeading: "Our Services Include:",
    points: [
      "University Selection – Guidance on choosing the best distance learning universities.",
      "Course Counseling – Assistance in selecting programs that align with your career goals.",
      "Admission Support – Step-by-step help in the enrollment process.",
      "Exam & Study Materials – Access to online study materials, video lectures, and resources.",
      "Placement Assistance – Career support and job placement guidance after course completion.",
    ],
    closing:
      "Upgrade your skills and earn a recognized degree from the comfort of your home. Enroll in our distance education programs today!",
  },
];

export default function ServicesPage({ onApplyClick }) {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 pt-28 pb-24 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-sky-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header + Breadcrumb (Home / Services) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 mb-5">
            <Link to="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-amber-400">Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
              Services
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            End-to-end career counseling, college selection, scholarship assistance, and
            direct admission support tailored to your academic goals.
          </p>
        </motion.div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className="group bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 p-7 sm:p-8 flex flex-col justify-between shadow-xl transition-all"
              >
                <div>
                  <div className="-mx-7 -mt-7 sm:-mx-8 sm:-mt-8 mb-6 h-44 overflow-hidden rounded-t-3xl">
                    <img
                      src={service.image}
                      alt={`${service.title} support`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className={`w-13 h-13 rounded-2xl border flex items-center justify-center shrink-0 ${service.accent}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-white tracking-tight">
                      {service.title}
                    </h2>
                  </div>

                  {/* Intro */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    {service.intro}
                  </p>

                  {/* Bullet Points */}
                  <div className="bg-white/[0.03] rounded-2xl border border-white/10 p-5 mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3.5">
                      {service.listHeading}
                    </h3>
                    <ul className="space-y-2.5">
                      {service.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Closing Line + CTA */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm font-medium text-slate-400 italic">
                    {service.closing}
                  </p>
                  <button
                    onClick={() => onApplyClick(service.title)}
                    className="shrink-0 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-md transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}