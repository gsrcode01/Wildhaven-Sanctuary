import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  X,
  ClipboardList,
  HeartPulse,
  PawPrint,
  Stethoscope,
  Search,
} from "lucide-react";
import Footer from "../components/Footer";
import {
  getMedicalRecords,
  createMedicalRecord,
  getAnimals,
} from "../services/api";

const EMPTY = {
  Animal: "",
  Disease: "",
  Treatment: "",
  Treatment_Date: "",
  Veterinarian_Name: "",
};
const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm";

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchRecords = async () => {
    try {
      const { data } = await getMedicalRecords();
      setRecords(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
    getAnimals()
      .then(({ data }) =>
        setAnimals(Array.isArray(data) ? data : (data.results ?? [])),
      )
      .catch(() => {});
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.Animal || !form.Disease || !form.Treatment_Date) return;
    setSaving(true);
    try {
      await createMedicalRecord(form);
      setForm(EMPTY);
      setShowForm(false);
      fetchRecords();
    } catch (err) {
      alert(err.response?.data ? JSON.stringify(err.response.data) : "Failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#B71C1C] to-[#C62828] pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-bold text-white mb-2"
          >
            Medical Records
          </motion.h1>
          <p className="text-white/80">Animal treatment and health tracking</p>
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
            {
              label: "Total Records",
              value: records.length,
              icon: ClipboardList,
            },
            {
              label: "This Month",
              value: records.filter(
                (r) =>
                  new Date(r.Treatment_Date).getMonth() ===
                  new Date().getMonth(),
              ).length,
              icon: HeartPulse,
            },
            {
              label: "Animals Treated",
              value: new Set(records.map((r) => r.Animal)).size,
              icon: PawPrint,
            },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#B71C1C]">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-2xl font-bold text-[#1B5E20]">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Treatment Records</h2>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-sm font-semibold hover:bg-[#2E7D32] transition-colors inline-flex items-center gap-2"
          >
            {showForm ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}{" "}
            {showForm ? "Cancel" : "Add Record"}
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
                  Add Medical Record
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Animal *
                    </label>
                    <select
                      value={form.Animal}
                      onChange={set("Animal")}
                      className={inputCls}
                    >
                      <option value="">Select animal...</option>
                      {animals.map((a) => (
                        <option key={a.Animal_ID} value={a.Animal_ID}>
                          {a.Animal_Name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Disease / Condition *
                    </label>
                    <input
                      type="text"
                      value={form.Disease}
                      onChange={set("Disease")}
                      placeholder="e.g. Fever"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Treatment Date *
                    </label>
                    <input
                      type="date"
                      value={form.Treatment_Date}
                      onChange={set("Treatment_Date")}
                      max={new Date().toISOString().split("T")[0]}
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Treatment Description
                    </label>
                    <textarea
                      value={form.Treatment}
                      onChange={set("Treatment")}
                      placeholder="Describe the treatment..."
                      rows={2}
                      className={inputCls + " resize-none"}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Veterinarian Name
                    </label>
                    <input
                      type="text"
                      value={form.Veterinarian_Name}
                      onChange={set("Veterinarian_Name")}
                      placeholder="Dr. Name"
                      className={inputCls}
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-5">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={handleSubmit}
                    disabled={saving}
                    className="px-6 py-2.5 bg-[#B71C1C] text-white rounded-xl font-semibold text-sm hover:bg-[#C62828] transition-colors disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Record"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading records...
          </div>
        )}
        {!loading && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-red-50">
                  <tr>
                    {[
                      "Animal",
                      "Disease",
                      "Treatment",
                      "Date",
                      "Veterinarian",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-xs font-semibold text-red-900 uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {records.map((r, i) => (
                    <motion.tr
                      key={r.Record_ID}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {r.Animal_detail?.Animal_Name ?? "#" + r.Animal}
                      </td>
                      <td className="px-5 py-4 text-gray-700">{r.Disease}</td>
                      <td className="px-5 py-4 text-gray-600 text-sm max-w-xs truncate">
                        {r.Treatment}
                      </td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        {r.Treatment_Date}
                      </td>
                      <td className="px-5 py-4 text-gray-600 text-sm">
                        {r.Veterinarian_Name}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {records.length === 0 && (
              <div className="text-center py-12">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-slate-800 font-semibold mb-3 shadow-sm">
                  MR
                </span>
                <p className="text-gray-500">No medical records yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
