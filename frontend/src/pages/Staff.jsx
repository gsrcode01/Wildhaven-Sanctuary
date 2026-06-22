import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, User, Briefcase, Timer, HeartPulse } from "lucide-react";
import Footer from "../components/Footer";
import { getStaff, createStaff } from "../services/api";
import { getStaffImage } from "../utils/cardImages";

const EMPTY = {
  Staff_Name: "",
  Role: "Ranger",
  Contact_Number: "",
  Shift_Timing: "Morning",
};
const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm";

const roleIcon = {
  Ranger: "RG",
  Veterinarian: "VT",
  Guide: "GD",
  Manager: "MG",
  Caretaker: "CT",
};
const roleColors = {
  Ranger: "bg-orange-100 text-orange-700",
  Veterinarian: "bg-red-100 text-red-700",
  Guide: "bg-yellow-100 text-yellow-700",
  Manager: "bg-purple-100 text-purple-700",
  Caretaker: "bg-green-100 text-green-700",
};

export default function Staff() {
  const [staff, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchStaff = async () => {
    try {
      const { data } = await getStaff();
      setStaff(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.Staff_Name || !form.Contact_Number) return;
    setSaving(true);
    try {
      await createStaff(form);
      setForm(EMPTY);
      setShowForm(false);
      fetchStaff();
    } catch (err) {
      alert(err.response?.data ? JSON.stringify(err.response.data) : "Failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Soft Glassmorphic Header */}
        <div className="bg-white/40 backdrop-blur-md border border-white/50 rounded-3xl p-6 sm:p-8 mb-8 shadow-sm">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-[#1E4D2B] mb-2"
          >
            Staff Management
          </motion.h1>
          <p className="text-[#5D4037] text-sm">
            Our dedicated team of wildlife professionals
          </p>
        </div>

        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — start Node server to see live data.
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm font-medium">
            {staff.length} staff member{staff.length !== 1 ? "s" : ""}
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl text-sm font-semibold hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all shadow-md inline-flex items-center gap-2"
          >
            {showForm ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}{" "}
            {showForm ? "Cancel" : "Add Staff Member"}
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
              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white/40">
                <h3 className="text-lg font-bold text-[#1E4D2B] mb-5">
                  Add New Staff Member
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={form.Staff_Name}
                      onChange={set("Staff_Name")}
                      placeholder="Full name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <select
                      value={form.Role}
                      onChange={set("Role")}
                      className={inputCls}
                    >
                      {[
                        "Ranger",
                        "Veterinarian",
                        "Guide",
                        "Manager",
                        "Caretaker",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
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
                      Shift
                    </label>
                    <select
                      value={form.Shift_Timing}
                      onChange={set("Shift_Timing")}
                      className={inputCls}
                    >
                      {[
                        "Morning",
                        "Afternoon",
                        "Evening",
                        "Night",
                        "Rotating",
                      ].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 mt-5">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={handleSubmit}
                    disabled={saving}
                    className="px-6 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all disabled:opacity-60 shadow-md"
                  >
                    {saving ? "Saving..." : "Save Staff"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading staff...
          </div>
        )}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {staff.map((member, i) => (
              <motion.div
                key={member.Staff_ID}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 25px 50px rgba(46,125,50,0.12)",
                }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/60 backdrop-blur-md rounded-[2rem] overflow-hidden shadow-lg border border-white/50 text-center"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={getStaffImage(member)}
                    alt={member.Staff_Name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 pt-4 text-center">
                  <div className="text-2xl mb-1 flex justify-center text-gray-400">
                    <User className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1E4D2B] mb-1">
                    {member.Staff_Name}
                  </h3>
                  <span
                    className={
                      "px-2 py-0.5 rounded-full text-xs font-semibold " +
                      (roleColors[member.Role] || "bg-gray-100 text-gray-600")
                    }
                  >
                    {member.Role}
                  </span>
                  <div className="flex justify-between text-xs text-gray-600 border-t border-white/40 pt-3 mt-3">
                    <span>Shift: {member.Shift_Timing}</span>
                    <span className="text-[#2E7D32] font-mono text-xs font-semibold">
                      {member.Contact_Number}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        {!loading && staff.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9]/50 backdrop-blur-sm text-[#1B5E20] shadow-sm">
              <User className="w-8 h-8" />
            </div>
            <p className="text-gray-500">No staff members in database yet.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
