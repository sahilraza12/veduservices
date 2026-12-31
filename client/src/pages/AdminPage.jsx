import { useState, useEffect } from "react";
import {
  LogOut,
  Trash2,
  RefreshCw,
  Search,
  Users,
  Clock,
  CheckCircle2,
  PhoneCall,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  fetchAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../services/api";
import AdminLogin from "../components/AdminLogin";

const STATUS_OPTIONS = ["New", "Contacted", "Admitted", "Closed"];

const statusStyles = {
  New: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  Contacted: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  Admitted: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  Closed: "bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30",
};

export default function AdminPage() {
  const [token, setToken] = useState(
    localStorage.getItem("vedu_admin_token") || ""
  );
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const handleLogout = () => {
    localStorage.removeItem("vedu_admin_token");
    setToken("");
    setEnquiries([]);
  };

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const res = await fetchAllEnquiries();
      setEnquiries(res.data || []);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadEnquiries();
    }
  }, [token]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateEnquiryStatus(id, newStatus);
      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: newStatus } : item
        )
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to delete enquiry");
    }
  };

  // Filtered list
  const filteredEnquiries = enquiries.filter((item) => {
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.interestedIn.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  // Stats
  const totalCount = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === "New").length;
  const contactedCount = enquiries.filter((e) => e.status === "Contacted").length;
  const admittedCount = enquiries.filter((e) => e.status === "Admitted").length;

  // 1. MODERN SPLIT-SCREEN LOGIN
  if (!token) {
    return <AdminLogin onLoginSuccess={(jwt) => setToken(jwt)} />;
  }

  // 2. ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-[#f7f8ff] dark:bg-[#070b18] text-slate-900 dark:text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Enquiries Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage student leads, update counseling status, and track admissions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadEnquiries}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                Total Leads
              </span>
              <Users className="w-5 h-5 text-sky-500" />
            </div>
            <p className="text-3xl font-extrabold mt-2">{totalCount}</p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                New
              </span>
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-sky-500">
              {newCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                Contacted
              </span>
              <PhoneCall className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-amber-500">
              {contactedCount}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                Admitted
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-3xl font-extrabold mt-2 text-emerald-500">
              {admittedCount}
            </p>
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by student name, phone, email, or course..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-sm font-medium focus:outline-none focus:border-sky-500"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Enquiries Table */}
        <div className="bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.03] text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-4 px-5">Student</th>
                  <th className="py-4 px-5">Contact</th>
                  <th className="py-4 px-5">Interested In</th>
                  <th className="py-4 px-5">Source</th>
                  <th className="py-4 px-5">Date</th>
                  <th className="py-4 px-5">Status</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="py-12 text-center text-slate-500"
                    >
                      Loading enquiries...
                    </td>
                  </tr>
                ) : filteredEnquiries.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="py-12 text-center text-slate-500"
                    >
                      No enquiries found.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-4 px-5">
                        <p className="font-bold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        {item.message && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs truncate">
                            {item.message}
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-5 space-y-1">
                        <a
                          href={`tel:${item.phone}`}
                          className="flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          {item.phone}
                        </a>
                        <a
                          href={`https://wa.me/91${item.phone.replace(/\D/g, "").replace(/^91/, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                        <a
                          href={`mailto:${item.email}`}
                          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:underline"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {item.email}
                        </a>
                      </td>

                      <td className="py-4 px-5 font-medium text-slate-800 dark:text-slate-200">
                        {item.interestedIn}
                      </td>

                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
                            item.source === "WhatsApp"
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : "bg-sky-500/15 text-sky-600 dark:text-sky-400"
                          }`}
                        >
                          {item.source === "WhatsApp" && (
                            <MessageCircle className="h-3.5 w-3.5" />
                          )}
                          {item.source || "Website Contact Form"}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      <td className="py-4 px-5">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item._id, e.target.value)
                          }
                          className={`text-xs font-bold px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                            statusStyles[item.status] || statusStyles.New
                          }`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => handleDelete(item._id)}
                          title="Delete Enquiry"
                          className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
