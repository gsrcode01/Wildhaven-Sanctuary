import { motion } from "framer-motion";
import { getAnimalImage } from "../utils/cardImages";

const healthColors = {
  Healthy: "bg-green-100 text-green-700 border border-green-200",
  Recovering: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  Critical: "bg-red-100 text-red-700 border border-red-200",
  Injured: "bg-orange-100 text-orange-700 border border-orange-200",
};

export default function AnimalCard({ animal, onView, onEdit, onMedical }) {
  const {
    name = "Unknown",
    species = "Unknown",
    age = "-",
    health = "Healthy",
    habitat = "Unknown",
    image,
  } = animal;
  const coverImage = image || getAnimalImage(animal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(27,94,32,0.2)" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#E8F5E9]"
    >
      {/* Image */}
      <div className="relative h-48 bg-[#F5F7F9] flex items-center justify-center overflow-hidden">
        <img
          src={coverImage}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div className="absolute top-3 right-3">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${healthColors[health] || healthColors.Healthy}`}
          >
            {health}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-[#1B5E20] mb-1">{name}</h3>
        <div className="space-y-1.5 text-sm text-gray-600">
          <div className="flex justify-between">
            <span className="font-medium text-[#6D4C41]">Species</span>
            <span>{species}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-[#6D4C41]">Age</span>
            <span>{age} years</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium text-[#6D4C41]">Habitat</span>
            <span className="text-right max-w-[55%]">{habitat}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onView?.(animal)}
            className="flex-1 py-2 rounded-lg bg-[#1B5E20] text-white text-xs font-semibold hover:bg-[#2E7D32] transition-colors"
          >
            View
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onEdit?.(animal)}
            className="flex-1 py-2 rounded-lg bg-[#E8F5E9] text-[#1B5E20] text-xs font-semibold hover:bg-[#C8E6C9] transition-colors border border-[#A5D6A7]"
          >
            Edit
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onMedical?.(animal)}
            className="flex-1 py-2 rounded-lg bg-[#6D4C41] text-white text-xs font-semibold hover:bg-[#5D4037] transition-colors"
          >
            Medical
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
