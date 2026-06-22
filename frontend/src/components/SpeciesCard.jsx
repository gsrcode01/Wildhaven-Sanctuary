import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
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

  const cardRef = useRef(null);

  // Motion values to track cursor position inside the card (0 to 1)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Translate coordinates to 3D rotation and translation shifts
  const rotateX = useTransform(y, [0, 1], [15, -15]);
  const rotateY = useTransform(x, [0, 1], [-15, 15]);
  const translateX = useTransform(x, [0, 1], [-8, 8]);
  const translateY = useTransform(y, [0, 1], [-8, 8]);

  function handleMouseMove(event) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width);
    y.set((event.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          boxShadow: "0 25px 50px rgba(27,94,32,0.18)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-white/90 rounded-2xl p-6 shadow-lg border border-white/40 relative overflow-hidden cursor-pointer"
      >
        <div className="relative -mx-6 -mt-6 mb-5 h-40 overflow-hidden">
          <img src={cover} alt={name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
        </div>

        {/* Decorative background circle */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#E8F5E9]/50 rounded-full opacity-60 pointer-events-none" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="text-xs uppercase tracking-[0.26em] text-[#2E7D32] bg-[#E8F5E9]/60 backdrop-blur-sm px-3 py-1 rounded-full font-semibold">
              {category}
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${endangeredColors[endangeredLevel] || "bg-gray-100/60 text-gray-600"}`}
            >
              {endangeredLevel}
            </span>
          </div>

          <h3 className="text-xl font-bold text-[#1E4D2B] mb-1">{name}</h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 bg-[#E8F5E9]/50 text-[#2E7D32] rounded text-xs font-semibold">
              {category}
            </span>
            {count !== "-" && (
              <span className="text-xs text-gray-600">
                Count:{" "}
                <span className="font-semibold text-[#6D4C41]">{count}</span>
              </span>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
              {description}
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              onView?.(species);
            }}
            className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white text-sm font-semibold hover:shadow-[0_0_12px_rgba(46,125,50,0.3)] transition-all"
            style={{ transform: "translateZ(15px)" }}
          >
            View Details
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
