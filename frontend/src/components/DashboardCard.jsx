import { motion } from "framer-motion";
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
      bg: "bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]",
      icon: "bg-[#4CAF50]/30",
      text: "text-white",
    },
    teal: {
      bg: "bg-gradient-to-br from-[#00695C] to-[#00897B]",
      icon: "bg-white/20",
      text: "text-white",
    },
    brown: {
      bg: "bg-gradient-to-br from-[#4E342E] to-[#6D4C41]",
      icon: "bg-white/20",
      text: "text-white",
    },
    amber: {
      bg: "bg-gradient-to-br from-[#E65100] to-[#EF6C00]",
      icon: "bg-white/20",
      text: "text-white",
    },
  };

  const theme = colorMap[color] || colorMap.green;
  const Icon = iconMap[icon] || PawPrint;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
      transition={{ duration: 0.3 }}
      className={`${theme.bg} ${theme.text} rounded-3xl p-6 relative overflow-hidden cursor-pointer`}
    >
      {/* Decorative circle */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
      <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-white/5 rounded-full" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-white/70 text-sm font-medium mb-1">{title}</p>
          <motion.p
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold leading-tight"
          >
            {value}
          </motion.p>
          {trend && (
            <p className="text-white/60 text-xs mt-2 flex items-center gap-1">
              <span className="text-green-300">↑</span> {trend}
            </p>
          )}
        </div>
        <div className={`${theme.icon} p-3 rounded-2xl`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
