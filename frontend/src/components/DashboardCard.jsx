import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  PawPrint,
  Feather,
  Users,
  ClipboardList,
  MapPin,
  Ticket,
} from "lucide-react";

const iconMap = {
  animals: PawPrint,
  species: Feather,
  staff: Users,
  records: ClipboardList,
  habitats: MapPin,
  visitors: Ticket,
};

export default function DashboardCard({
  title,
  value,
  icon,
  color = "green",
  trend,
}) {
  const colorMap = {
    green: {
      bg: "bg-gradient-to-br from-[#1B5E20]/80 to-[#2E7D32]/80",
      icon: "bg-[#4CAF50]/30",
      text: "text-white",
    },
    teal: {
      bg: "bg-gradient-to-br from-[#00695C]/80 to-[#00897B]/80",
      icon: "bg-white/20",
      text: "text-white",
    },
    brown: {
      bg: "bg-gradient-to-br from-[#4E342E]/80 to-[#6D4C41]/80",
      icon: "bg-white/20",
      text: "text-white",
    },
    amber: {
      bg: "bg-gradient-to-br from-[#E65100]/80 to-[#EF6C00]/80",
      icon: "bg-white/20",
      text: "text-white",
    },
  };

  const theme = colorMap[color] || colorMap.green;
  const Icon = iconMap[icon] || PawPrint;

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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          boxShadow: "0 25px 50px rgba(0,0,0,0.22)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`${theme.bg} ${theme.text} rounded-3xl p-6 relative overflow-hidden cursor-pointer border border-white/20 shadow-lg`}
      >
        {/* Decorative circle */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full pointer-events-none" />
        <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-white/5 rounded-full pointer-events-none" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium mb-1">{title}</p>
            <motion.p
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold leading-tight"
              style={{ transform: "translateZ(10px)" }}
            >
              {value}
            </motion.p>
            {trend && (
              <p className="text-white/60 text-xs mt-2 flex items-center gap-1">
                <span className="text-green-300">↑</span> {trend}
              </p>
            )}
          </div>
          <div className={`${theme.icon} p-3 rounded-2xl`} style={{ transform: "translateZ(15px)" }}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
