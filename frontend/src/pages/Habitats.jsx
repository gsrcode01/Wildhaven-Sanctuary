import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, TreeDeciduous, X, Plus, Globe } from "lucide-react";
import Footer from "../components/Footer";
import { getHabitats, createHabitat } from "../services/api";
import { getHabitatImage } from "../utils/cardImages";

const EMPTY = { Habitat_Type: "Forest", Location: "", Area_Size: "" };
const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm";

const typeIcon = {
  Forest: "F",
  Grassland: "G",
  Wetland: "W",
  Savanna: "S",
  Desert: "D",
  Mountain: "M",
  Coastal: "C",
  Tropical: "T",
};
const typeGrad = {
  Forest: "from-[#1B5E20] to-[#2E7D32]",
  Grassland: "from-[#E65100] to-[#EF6C00]",
  Wetland: "from-[#01579B] to-[#0277BD]",
  Savanna: "from-[#004D40] to-[#00695C]",
  Desert: "from-[#F57F17] to-[#F9A825]",
  Mountain: "from-[#37474F] to-[#455A64]",
  Coastal: "from-[#006064] to-[#00838F]",
  Tropical: "from-[#1A237E] to-[#283593]",
};

export default function Habitats() {
  const [habitats, setHabitats] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchHabitats = async () => {
    try {
      const { data } = await getHabitats();
      setHabitats(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabitats();
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.Location || !form.Area_Size) return;
    setSaving(true);
    try {
      await createHabitat({ ...form, Area_Size: parseFloat(form.Area_Size) });
      setForm(EMPTY);
      setShowForm(false);
      fetchHabitats();
    } catch (err) {
      alert(err.response?.data ? JSON.stringify(err.response.data) : "Failed.");
    } finally {
      setSaving(false);
    }
  };

  const totalArea = habitats.reduce(
    (sum, h) => sum + parseFloat(h.Area_Size || 0),
    0,
  );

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
            Habitat Management
          </motion.h1>
          <p className="text-[#5D4037] text-sm">
            Overview of all sanctuary habitat zones
          </p>
        </div>

        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50/50 backdrop-blur-sm border border-yellow-200/50 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — start Node server to see live data.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { label: "Total Zones", value: habitats.length, icon: MapPin },
            {
              label: "Total Area",
              value: totalArea.toFixed(0) + " ha",
              icon: ShieldCheck,
            },
            {
              label: "Habitat Types",
              value: new Set(habitats.map((h) => h.Habitat_Type)).size,
              icon: TreeDeciduous,
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/50 backdrop-blur-md rounded-[2rem] p-6 shadow-lg border border-white/50 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5E9]/50 backdrop-blur-sm text-[#2E7D32]">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-2xl font-bold text-[#1E4D2B]">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-end mb-6">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl text-sm font-semibold hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all inline-flex items-center gap-2 shadow-md"
          >
            {showForm ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {showForm ? "Cancel" : "Add Habitat"}
          </motion.button>
        </div>

        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-8 overflow-hidden"
          >
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white/40">
              <h3 className="text-lg font-bold text-[#1E4D2B] mb-5">
                Add New Habitat Zone
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Habitat Type
                  </label>
                  <select
                    value={form.Habitat_Type}
                    onChange={set("Habitat_Type")}
                    className={inputCls}
                  >
                    {[
                      "Forest",
                      "Grassland",
                      "Wetland",
                      "Savanna",
                      "Desert",
                      "Mountain",
                      "Coastal",
                      "Tropical",
                    ].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={form.Location}
                    onChange={set("Location")}
                    placeholder="e.g. North Wing Zone A"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Area Size (hectares) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.Area_Size}
                    onChange={set("Area_Size")}
                    placeholder="e.g. 120"
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSubmit}
                  disabled={saving}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all disabled:opacity-60 shadow-md"
                >
                  {saving ? "Saving..." : "Save Habitat"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading habitats...
          </div>
        )}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {habitats.map((h, i) => (
              <motion.div
                key={h.Habitat_ID}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 25px 50px rgba(46,125,50,0.12)",
                }}
                transition={{ delay: i * 0.07 }}
                className="bg-white/60 backdrop-blur-md rounded-[2rem] overflow-hidden shadow-lg border border-white/50"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={getHabitatImage(h)}
                    alt={h.Location}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                  <div className={`absolute top-4 left-4 rounded-full bg-gradient-to-r ${typeGrad[h.Habitat_Type] || "from-gray-600 to-gray-800"} px-3 py-1 text-xs uppercase tracking-[0.18em] text-white font-semibold shadow-sm flex items-center gap-1.5`}>
                    <span>{h.Habitat_Type}</span>
                  </div>
                  <div className="absolute right-4 bottom-4 text-right text-white">
                    <p className="text-sm opacity-90">Area</p>
                    <p className="text-xl font-bold">{h.Area_Size} ha</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#1E4D2B] text-lg mb-1">
                    {h.Location}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Type: {h.Habitat_Type}
                  </p>
                  <p className="text-sm text-gray-600">
                    Area: {h.Area_Size} hectares
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        {!loading && habitats.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9] text-[#1B5E20] shadow-sm">
              <Globe className="w-8 h-8" />
            </div>
            <p className="text-gray-500">No habitats in database yet.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
