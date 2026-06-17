import { motion } from "framer-motion";
import { getSpeciesImage } from "../utils/cardImages";

const endangeredColors = {
  "Least Concern": "bg-green-100 text-green-700",
  Vulnerable: "bg-yellow-100 text-yellow-700",
  Endangered: "bg-orange-100 text-orange-700",
  "Critically Endangered": "bg-red-100 text-red-700",
  Extinct: "bg-gray-200 text-gray-700",
};

export default function SpeciesCard({ species, onView }) {
  const {
    name = "Unknown",
    category = "Mammal",
    endangeredLevel = "Least Concern",
    count = "-",
    description = "",
    image,
  } = species;

  const cover = image || getSpeciesImage(species);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5, boxShadow: "0 16px 35px rgba(27,94,32,0.18)" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-md border border-[#E8F5E9] relative overflow-hidden"
    >
      <div className="relative -mx-6 -mt-6 mb-5 h-40 overflow-hidden">
        <img src={cover} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
      </div>

      {/* Decorative background circle */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#E8F5E9] rounded-full opacity-60" />

      <div className="relative">
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="text-xs uppercase tracking-[0.26em] text-white/80 bg-white/10 px-3 py-1 rounded-full">
            {category}
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${endangeredColors[endangeredLevel] || "bg-gray-100 text-gray-600"}`}
          >
            {endangeredLevel}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#1B5E20] mb-1">{name}</h3>

        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded text-xs font-medium">
            {category}
          </span>
          {count !== "-" && (
            <span className="text-xs text-gray-500">
              Count:{" "}
              <span className="font-semibold text-[#6D4C41]">{count}</span>
            </span>
          )}
        </div>

        {description && (
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onView?.(species)}
          className="mt-4 w-full py-2 rounded-xl bg-[#1B5E20] text-white text-sm font-semibold hover:bg-[#2E7D32] transition-colors"
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
}
