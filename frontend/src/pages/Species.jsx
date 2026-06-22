import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, X, Plus } from "lucide-react";
import SpeciesCard from "../components/SpeciesCard";
import Footer from "../components/Footer";
import { getSpecies, createSpecies } from "../services/api";
import { getSpeciesImage } from "../utils/cardImages";

const categories = [
  "All",
  "Mammal",
  "Bird",
  "Reptile",
  "Amphibian",
  "Fish",
  "Insect",
];
const endangeredLevels = [
  "All",
  "Least Concern",
  "Near Threatened",
  "Vulnerable",
  "Endangered",
  "Critically Endangered",
];
const EMPTY = {
  Species_Name: "",
  Category: "Mammal",
  Endangered_Level: "Least Concern",
};
const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm";

function toCard(s) {
  return {
    id: s.Species_ID,
    name: s.Species_Name,
    category: s.Category,
    endangeredLevel: s.Endangered_Level,
    count: "",
    description: s.Category + " — " + s.Endangered_Level,
    image: getSpeciesImage(s),
  };
}

export default function Species() {
  const [list, setList] = useState([]);
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedSpecies, setSelectedSpecies] = useState(null);

  const fetchSpecies = async () => {
    try {
      const { data } = await getSpecies();
      setList(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpecies();
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.Species_Name) return;
    setSaving(true);
    try {
      await createSpecies(form);
      setForm(EMPTY);
      setShowForm(false);
      fetchSpecies();
    } catch (err) {
      alert(err.response?.data ? JSON.stringify(err.response.data) : "Failed.");
    } finally {
      setSaving(false);
    }
  };

  const filtered = list
    .map(toCard)
    .filter(
      (s) =>
        (category === "All" || s.category === category) &&
        (level === "All" || s.endangeredLevel === level),
    );

  const handleView = (speciesCard) => {
    setSelectedSpecies(speciesCard);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Soft Glassmorphic Header */}
        <div className="bg-white/40 backdrop-blur-md border border-white/40 rounded-3xl p-6 sm:p-8 mb-8 shadow-sm">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-[#1B5E20] mb-2"
          >
            Species Database
          </motion.h1>
          <p className="text-[#5D4037] text-sm">
            Explore all protected species in our sanctuary
          </p>
        </div>

        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50/50 backdrop-blur-sm border border-yellow-200/50 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — start Node server to see live data.
          </div>
        )}

        <div className="flex justify-end mb-6">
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
            {showForm ? "Cancel" : "Add Species"}
          </motion.button>
        </div>

        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-8 overflow-hidden"
          >
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white/40">
              <h3 className="text-lg font-bold text-[#1B5E20] mb-5">
                Add New Species
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Species Name *
                  </label>
                  <input
                    type="text"
                    value={form.Species_Name}
                    onChange={set("Species_Name")}
                    placeholder="e.g. Bengal Tiger"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={form.Category}
                    onChange={set("Category")}
                    className={inputCls}
                  >
                    {[
                      "Mammal",
                      "Bird",
                      "Reptile",
                      "Amphibian",
                      "Fish",
                      "Insect",
                    ].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Endangered Level
                  </label>
                  <select
                    value={form.Endangered_Level}
                    onChange={set("Endangered_Level")}
                    className={inputCls}
                  >
                    {[
                      "Least Concern",
                      "Near Threatened",
                      "Vulnerable",
                      "Endangered",
                      "Critically Endangered",
                      "Extinct in Wild",
                      "Extinct",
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
                  className="px-6 py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Species"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex flex-col gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCategory(cat)}
                  className={
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 backdrop-blur-sm " +
                    (category === cat
                      ? "bg-[#1B5E20] text-white border border-[#1B5E20]/20 shadow-sm"
                      : "bg-white/40 text-gray-600 border border-white/50 hover:bg-[#1B5E20]/5 hover:text-[#1B5E20]")
                  }
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
              Conservation Status
            </p>
            <div className="flex flex-wrap gap-2">
              {endangeredLevels.map((lvl) => (
                <motion.button
                  key={lvl}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setLevel(lvl)}
                  className={
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 backdrop-blur-sm " +
                    (level === lvl
                      ? "bg-[#6D4C41] text-white border border-[#6D4C41]/20 shadow-sm"
                      : "bg-white/40 text-gray-600 border border-white/50 hover:bg-[#6D4C41]/5 hover:text-[#6D4C41]")
                  }
                >
                  {lvl}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading species...
          </div>
        )}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <SpeciesCard species={s} onView={handleView} />
              </motion.div>
            ))}
          </div>
        )}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9] text-[#1B5E20] shadow-sm">
              <Leaf className="w-8 h-8" />
            </div>
            <p className="text-gray-500">
              No species found with the selected filters.
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedSpecies && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedSpecies(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-[#1B5E20]" />
                  <h2 className="text-xl font-bold text-[#1B5E20]">
                    Species Details
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedSpecies(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  ["Species ID", selectedSpecies.id ?? "—"],
                  ["Name", selectedSpecies.name ?? "—"],
                  ["Category", selectedSpecies.category ?? "—"],
                  ["Endangered Level", selectedSpecies.endangeredLevel ?? "—"],
                  ["Description", selectedSpecies.description ?? "—"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-b border-gray-100 pb-2"
                  >
                    <span className="font-medium text-gray-600">{label}</span>
                    <span className="text-gray-800 text-right">{value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedSpecies(null)}
                className="mt-6 w-full py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
