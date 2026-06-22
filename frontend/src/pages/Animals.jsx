import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, X, Stethoscope } from "lucide-react";
import AnimalCard from "../components/AnimalCard";
import Footer from "../components/Footer";
import { getAnimalImage } from "../utils/cardImages";
import {
  getAnimals,
  createAnimal,
  updateAnimal,
  getSpecies,
  getHabitats,
  getMedicalRecords,
} from "../services/api";

const EMPTY_FORM = {
  Animal_Name: "",
  Species: "",
  Gender: "Unknown",
  Age: "",
  Health_Status: "Healthy",
  Conservation_Status: "Stable",
  Habitat: "",
};

const GENDERS = ["Male", "Female", "Unknown"];
const HEALTH_STATUSES = ["Healthy", "Recovering", "Critical", "Injured"];
const CONSERVATION_STATUSES = ["Stable", "Vulnerable", "Endangered", "Extinct"];

function toCard(a) {
  return {
    id: a.Animal_ID,
    icon: "AN",
    name: a.Animal_Name,
    species: a.Species_detail?.Species_Name ?? "Unknown",
    age: a.Age,
    health: a.Health_Status,
    habitat: a.Habitat_detail?.Location ?? "Unknown",
    image: getAnimalImage(a),
  };
}

export default function Animals() {
  const [animals, setAnimals] = useState([]);
  const [speciesList, setSpecies] = useState([]);
  const [habitatList, setHabitats] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [saving, setSaving] = useState(false);

  // modal state
  const [modal, setModal] = useState(null); // 'view' | 'edit' | 'medical'
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [medLoading, setMedLoading] = useState(false);

  const fetchAnimals = useCallback(async () => {
    try {
      const params = search ? { search } : {};
      const { data } = await getAnimals(params);
      setAnimals(Array.isArray(data) ? data : (data.results ?? []));
      setApiError(false);
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchAnimals();
    Promise.all([getSpecies(), getHabitats()])
      .then(([s, h]) => {
        setSpecies(Array.isArray(s.data) ? s.data : (s.data.results ?? []));
        setHabitats(Array.isArray(h.data) ? h.data : (h.data.results ?? []));
      })
      .catch(() => {});
  }, [fetchAnimals]);

  const handleSubmit = async () => {
    if (!form.Animal_Name || !form.Species || !form.Habitat || form.Age === "")
      return;
    setSaving(true);
    try {
      await createAnimal({ ...form, Age: Number(form.Age) });
      setForm(EMPTY_FORM);
      setShowForm(false);
      fetchAnimals();
    } catch (err) {
      alert(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Failed to save animal.",
      );
    } finally {
      setSaving(false);
    }
  };

  // --- View handler ---
  const handleView = (card) => {
    const raw = animals.find((a) => a.Animal_ID === card.id) ?? card;
    setSelectedAnimal(raw);
    setModal("view");
  };

  // --- Edit handler ---
  const handleEdit = (card) => {
    const raw = animals.find((a) => a.Animal_ID === card.id);
    if (!raw) return;
    setSelectedAnimal(raw);
    setEditForm({
      Animal_Name: raw.Animal_Name,
      Species: raw.Species != null ? String(raw.Species) : "",
      Gender: raw.Gender ?? "Unknown",
      Age: raw.Age,
      Health_Status: raw.Health_Status,
      Conservation_Status: raw.Conservation_Status,
      Habitat: raw.Habitat != null ? String(raw.Habitat) : "",
    });
    setModal("edit");
  };

  const handleSaveEdit = async () => {
    if (
      !editForm.Animal_Name ||
      !editForm.Species ||
      !editForm.Habitat ||
      editForm.Age === ""
    )
      return;
    setSaving(true);
    try {
      await updateAnimal(selectedAnimal.Animal_ID, {
        ...editForm,
        Age: Number(editForm.Age),
        Species: Number(editForm.Species),
        Habitat: Number(editForm.Habitat),
      });
      setModal(null);
      fetchAnimals();
    } catch (err) {
      alert(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Failed to update animal.",
      );
    } finally {
      setSaving(false);
    }
  };

  // --- Medical handler ---
  const handleMedical = async (card) => {
    const raw = animals.find((a) => a.Animal_ID === card.id) ?? card;
    setSelectedAnimal(raw);
    setMedicalRecords([]);
    setModal("medical");
    setMedLoading(true);
    try {
      const { data } = await getMedicalRecords({ Animal: card.id });
      setMedicalRecords(Array.isArray(data) ? data : (data.results ?? []));
    } catch {
      setMedicalRecords([]);
    } finally {
      setMedLoading(false);
    }
  };

  const addFormFields = [
    {
      name: "Animal_Name",
      label: "Animal Name",
      type: "text",
      placeholder: "e.g. Simba",
    },
    {
      name: "Age",
      label: "Age (years)",
      type: "number",
      placeholder: "e.g. 5",
    },
    {
      name: "Species",
      label: "Species",
      type: "dropdown",
      options: speciesList,
      getVal: (o) => o.Species_ID,
      getLabel: (o) => o.Species_Name,
    },
    {
      name: "Habitat",
      label: "Habitat",
      type: "dropdown",
      options: habitatList,
      getVal: (o) => o.Habitat_ID,
      getLabel: (o) => o.Location,
    },
    { name: "Gender", label: "Gender", type: "select", options: GENDERS },
    {
      name: "Health_Status",
      label: "Health Status",
      type: "select",
      options: HEALTH_STATUSES,
    },
    {
      name: "Conservation_Status",
      label: "Conservation Status",
      type: "select",
      options: CONSERVATION_STATUSES,
    },
  ];

  const filtered = animals
    .map(toCard)
    .filter(
      (a) =>
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.species.toLowerCase().includes(search.toLowerCase()) ||
        a.habitat.toLowerCase().includes(search.toLowerCase()),
    );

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
            Animal Management
          </motion.h1>
          <p className="text-[#5D4037] text-sm">
            Track and manage all sanctuary animals
          </p>
        </div>

        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50/50 backdrop-blur-sm border border-yellow-200/50 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — start Node server to see live data.
          </div>
        )}

        {/* Search + Add */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, species, or habitat..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-white/30 bg-white/50 backdrop-blur-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent text-sm"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors shadow-md flex items-center gap-2"
          >
            {showForm ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}{" "}
            {showForm ? "Cancel" : "Add Animal"}
          </motion.button>
        </div>

        {/* Add Animal Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white/40">
                <h3 className="text-lg font-bold text-[#1B5E20] mb-5">
                  Add New Animal
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {addFormFields.map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                      </label>
                      {field.type === "dropdown" ? (
                        <select
                          value={form[field.name]}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              [field.name]: e.target.value,
                            }))
                          }
                        >
                          <option value="">Select...</option>
                          {field.options.map((o) => (
                            <option
                              key={field.getVal(o)}
                              value={field.getVal(o)}
                            >
                              {field.getLabel(o)}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "select" ? (
                        <select
                          value={form[field.name]}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              [field.name]: e.target.value,
                            }))
                          }
                        >
                          {field.options.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={form[field.name]}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              [field.name]: e.target.value,
                            }))
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-5">
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={handleSubmit}
                    disabled={saving}
                    className="px-6 py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors disabled:opacity-60"
                  >
                    {saving ? "Saving…" : "Save Animal"}
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setShowForm(false)}
                    className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        {!loading && (
          <p className="text-sm text-gray-500 mb-4">
            Showing{" "}
            <span className="font-semibold text-[#1B5E20]">
              {filtered.length}
            </span>{" "}
            animals
          </p>
        )}

        {loading && (
          <div className="text-center py-16 text-gray-400 animate-pulse">
            Loading animals...
          </div>
        )}

        {/* Animal Cards Grid */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((animal, i) => (
              <motion.div
                key={animal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <AnimalCard
                  animal={animal}
                  onView={handleView}
                  onEdit={handleEdit}
                  onMedical={handleMedical}
                />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9] text-[#1B5E20] shadow-sm">
              <Search className="w-7 h-7" />
            </div>
            <p className="text-gray-500 text-lg">
              No animals found matching "{search}"
            </p>
          </div>
        )}
      </div>

      {/* ── VIEW MODAL ─────────────────────────────────────── */}
      <AnimatePresence>
        {modal === "view" && selectedAnimal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-[#1B5E20]">
                  Animal Details
                </h2>
                <button
                  onClick={() => setModal(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  ["Name", selectedAnimal.Animal_Name],
                  [
                    "Species",
                    selectedAnimal.Species_detail?.Species_Name ?? "—",
                  ],
                  ["Habitat", selectedAnimal.Habitat_detail?.Location ?? "—"],
                  ["Gender", selectedAnimal.Gender ?? "—"],
                  [
                    "Age",
                    selectedAnimal.Age != null
                      ? `${selectedAnimal.Age} years`
                      : "—",
                  ],
                  ["Health Status", selectedAnimal.Health_Status ?? "—"],
                  [
                    "Conservation Status",
                    selectedAnimal.Conservation_Status ?? "—",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between border-b border-gray-100 pb-2"
                  >
                    <span className="font-medium text-gray-600">{label}</span>
                    <span className="text-gray-800 text-right">{value}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setModal(null)}
                className="mt-6 w-full py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── EDIT MODAL ──────────────────────────────────────── */}
      <AnimatePresence>
        {modal === "edit" && selectedAnimal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-[#1B5E20]">
                  ✏️ Edit Animal
                </h2>
                <button
                  onClick={() => setModal(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Animal Name
                  </label>
                  <input
                    type="text"
                    value={editForm.Animal_Name}
                    onChange={(e) =>
                      setEditForm((f) => ({
                        ...f,
                        Animal_Name: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  />
                </div>
                {/* Age */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age (years)
                  </label>
                  <input
                    type="number"
                    value={editForm.Age}
                    onChange={(e) =>
                      setEditForm((f) => ({ ...f, Age: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  />
                </div>
                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select
                    value={editForm.Gender}
                    onChange={(e) =>
                      setEditForm((f) => ({ ...f, Gender: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  >
                    {GENDERS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Species */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Species
                  </label>
                  <select
                    value={editForm.Species}
                    onChange={(e) =>
                      setEditForm((f) => ({ ...f, Species: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  >
                    <option value="">Select…</option>
                    {speciesList.map((s) => (
                      <option key={s.Species_ID} value={s.Species_ID}>
                        {s.Species_Name}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Habitat */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Habitat
                  </label>
                  <select
                    value={editForm.Habitat}
                    onChange={(e) =>
                      setEditForm((f) => ({ ...f, Habitat: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  >
                    <option value="">Select…</option>
                    {habitatList.map((h) => (
                      <option key={h.Habitat_ID} value={h.Habitat_ID}>
                        {h.Location}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Health Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Health Status
                  </label>
                  <select
                    value={editForm.Health_Status}
                    onChange={(e) =>
                      setEditForm((f) => ({
                        ...f,
                        Health_Status: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  >
                    {HEALTH_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Conservation Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Conservation Status
                  </label>
                  <select
                    value={editForm.Conservation_Status}
                    onChange={(e) =>
                      setEditForm((f) => ({
                        ...f,
                        Conservation_Status: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4CAF50] text-sm"
                  >
                    {CONSERVATION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSaveEdit}
                  disabled={saving}
                  className="flex-1 py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors disabled:opacity-60"
                >
                  {saving ? "Saving…" : "Save Changes"}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setModal(null)}
                  className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── MEDICAL RECORDS MODAL ───────────────────────────── */}
      <AnimatePresence>
        {modal === "medical" && selectedAnimal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#E8F5E9] text-[#1B5E20] font-semibold text-lg shadow-sm mb-2">
                    MR
                  </div>
                  <h2 className="text-xl font-bold text-[#1B5E20]">
                    Medical Records — {selectedAnimal.Animal_Name}
                  </h2>
                </div>
                <button
                  onClick={() => setModal(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  &times;
                </button>
              </div>
              <div className="overflow-y-auto flex-1">
                {medLoading ? (
                  <div className="text-center py-10 text-gray-400">
                    Loading…
                  </div>
                ) : medicalRecords.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="mx-auto mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9] text-[#1B5E20] shadow-sm">
                      <Stethoscope className="w-8 h-8" />
                    </div>
                    <p className="text-gray-500">
                      No medical records found for this animal.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {medicalRecords.map((rec) => (
                      <div
                        key={rec.Record_ID}
                        className="border border-[#E8F5E9] rounded-xl p-4 bg-[#F9FBE7]"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold text-[#1B5E20] text-sm">
                            {rec.Disease}
                          </span>
                          <span className="text-xs text-gray-500">
                            {rec.Treatment_Date}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-1">
                          <span className="font-medium">Treatment:</span>{" "}
                          {rec.Treatment}
                        </p>
                        <p className="text-xs text-gray-500">
                          Veterinarian: {rec.Veterinarian_Name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => setModal(null)}
                className="mt-5 w-full py-2.5 bg-[#1B5E20] text-white rounded-xl font-semibold text-sm hover:bg-[#2E7D32] transition-colors"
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
