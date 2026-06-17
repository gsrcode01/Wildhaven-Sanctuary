import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  UserPlus,
  Users,
  CalendarDays,
  CheckCircle2,
  X,
} from "lucide-react";
import Footer from "../components/Footer";
import { getVisitors, createVisitor } from "../services/api";

const EMPTY = {
  Visitor_Name: "",
  Entry_Date: "",
  Contact_Number: "",
  Permit_Number: "",
};
const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm";

export default function Visitors() {
  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchVisitors = async () => {
    try {
      const { data } = await getVisitors();
      setVisitors(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (
      !form.Visitor_Name ||
      !form.Entry_Date ||
      !form.Contact_Number ||
      !form.Permit_Number
    )
      return;
    setSaving(true);
    try {
      await createVisitor(form);
      setForm(EMPTY);
      setShowForm(false);
      fetchVisitors();
    } catch (err) {
      alert(err.response?.data ? JSON.stringify(err.response.data) : "Failed.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = visitors.filter(
    (v) =>
      v.Visitor_Name.toLowerCase().includes(search.toLowerCase()) ||
      v.Permit_Number.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#4527A0] to-[#5E35B1] pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-bold text-white mb-2"
          >
            Visitor Management
          </motion.h1>
          <p className="text-white/80">Track and manage sanctuary visitors</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — start Django server to see live data.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Visitors", value: visitors.length, icon: Users },
            {
              label: "This Month",
              value: visitors.filter(
                (v) =>
                  new Date(v.Entry_Date).getMonth() === new Date().getMonth(),
              ).length,
              icon: CalendarDays,
            },
            {
              label: "Today",
              value: visitors.filter(
                (v) => v.Entry_Date === new Date().toISOString().split("T")[0],
              ).length,
              icon: CheckCircle2,
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#4527A0]">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-2xl font-bold text-[#1B5E20]">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or permit..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors inline-flex items-center gap-2"
          >
            {showForm ? (
              <X className="w-4 h-4" />
            ) : (
              <UserPlus className="w-4 h-4" />
            )}{" "}
            {showForm ? "Cancel" : "Register Visitor"}
          </motion.button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="bg-white rounded-2xl p-6 shadow-md border border-[#E8F5E9]">
                <h3 className="text-lg font-bold text-[#1B5E20] mb-5">
                  Register New Visitor
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={form.Visitor_Name}
                      onChange={set("Visitor_Name")}
                      placeholder="Full name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Entry Date *
                    </label>
                    <input
                      type="date"
                      value={form.Entry_Date}
                      onChange={set("Entry_Date")}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Number *
                    </label>
                    <input
                      type="text"
                      value={form.Contact_Number}
                      onChange={set("Contact_Number")}
                      placeholder="e.g. 9876543210"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Permit Number *
                    </label>
                    <input
                      type="text"
                      value={form.Permit_Number}
                      onChange={set("Permit_Number")}
                      placeholder="e.g. VIS-2025-001"
                      className={inputCls}
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-5">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={handleSubmit}
                    disabled={saving}
                    className="px-6 py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Register Visitor"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading visitors...
          </div>
        )}
        {!loading && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#EDE7F6]">
                  <tr>
                    {[
                      "Visitor Name",
                      "Entry Date",
                      "Contact",
                      "Permit Number",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-xs font-semibold text-purple-900 uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((v, i) => (
                    <motion.tr
                      key={v.Visitor_ID}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {v.Visitor_Name}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {v.Entry_Date}
                      </td>
                      <td className="px-5 py-4 text-gray-600 font-mono text-sm">
                        {v.Contact_Number}
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {v.Permit_Number}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <span className="text-4xl block mb-3">🎟️</span>
                <p className="text-gray-500">No visitors found.</p>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
