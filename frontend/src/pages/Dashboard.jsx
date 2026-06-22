import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DashboardCard from "../components/DashboardCard";
import Footer from "../components/Footer";
import {
  getAnimals,
  getSpecies,
  getStaff,
  getMedicalRecords,
  getHabitats,
  getVisitors,
} from "../services/api";

function BarChart({ data, title }) {
  return (
    <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/40">
      <h3 className="font-bold text-gray-800 mb-5">{title}</h3>
      <div className="space-y-4">
        {data.map((item, i) => (
          <div key={item.label || item.name}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-gray-700">
                {item.label || item.name}
              </span>
              <span className="text-gray-500">
                {item.count} ({item.percent}%)
              </span>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: item.percent + "%" }}
                transition={{
                  delay: i * 0.1 + 0.3,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    animals: 0,
    species: 0,
    staff: 0,
    records: 0,
    habitats: 0,
    visitors: 0,
  });
  const [health, setHealth] = useState([]);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [a, s, st, r, h, v] = await Promise.all([
          getAnimals(),
          getSpecies(),
          getStaff(),
          getMedicalRecords(),
          getHabitats(),
          getVisitors(),
        ]);
        const aList = Array.isArray(a.data) ? a.data : (a.data.results ?? []);
        const sList = Array.isArray(s.data) ? s.data : (s.data.results ?? []);
        const stList = Array.isArray(st.data)
          ? st.data
          : (st.data.results ?? []);
        const rList = Array.isArray(r.data) ? r.data : (r.data.results ?? []);
        const hList = Array.isArray(h.data) ? h.data : (h.data.results ?? []);
        const vList = Array.isArray(v.data) ? v.data : (v.data.results ?? []);

        setStats({
          animals: aList.length,
          species: sList.length,
          staff: stList.length,
          records: rList.length,
          habitats: hList.length,
          visitors: vList.length,
        });

        const healthGroups = aList.reduce((acc, animal) => {
          acc[animal.Health_Status] = (acc[animal.Health_Status] || 0) + 1;
          return acc;
        }, {});
        const colors = {
          Healthy: "#4CAF50",
          Recovering: "#FF9800",
          Injured: "#F44336",
          Critical: "#9C27B0",
          "Under Treatment": "#2196F3",
        };
        const total = aList.length || 1;
        setHealth(
          Object.entries(healthGroups).map(([label, count]) => ({
            label,
            count,
            color: colors[label] || "#666",
            percent: Math.round((count / total) * 100),
          })),
        );
        setApiError(false);
      } catch {
        setApiError(true);
      }
    };
    fetchAll();
  }, []);

  const dashStats = [
    {
      title: "Total Animals",
      value: stats.animals,
      icon: "animals",
      color: "green",
      trend: "Live",
    },
    {
      title: "Total Species",
      value: stats.species,
      icon: "species",
      color: "teal",
      trend: "Live",
    },
    {
      title: "Total Staff",
      value: stats.staff,
      icon: "staff",
      color: "brown",
      trend: "Live",
    },
    {
      title: "Medical Records",
      value: stats.records,
      icon: "records",
      color: "amber",
      trend: "Live",
    },
  ];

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
            Dashboard
          </motion.h1>
          <p className="text-[#5D4037] text-sm">
            Wildlife Sanctuary — Live statistics and operations
          </p>
        </div>

        {apiError && (
          <div className="mb-6 px-4 py-3 bg-yellow-50/50 backdrop-blur-sm border border-yellow-200/50 rounded-xl text-yellow-700 text-sm">
            Backend unavailable — showing zeros. Start Node server to see live stats.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {dashStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <DashboardCard {...s} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BarChart
            title="Animal Health Status"
            data={
              health.length > 0
                ? health
                : [{ label: "No data", count: 0, percent: 0, color: "#ccc" }]
            }
          />
          <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/40">
            <h3 className="font-bold text-gray-800 mb-5">Sanctuary Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Habitats",
                  value: stats.habitats,
                  color: "bg-green-50/50 text-green-700 border border-green-100/35",
                },
                {
                  label: "Visitors",
                  value: stats.visitors,
                  color: "bg-purple-50/50 text-purple-700 border border-purple-100/35",
                },
                {
                  label: "Species",
                  value: stats.species,
                  color: "bg-teal-50/50 text-teal-700 border border-teal-100/35",
                },
                {
                  label: "Animals",
                  value: stats.animals,
                  color: "bg-amber-50/50 text-amber-700 border border-amber-100/35",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={item.color + " rounded-xl p-4 text-center"}
                >
                  <p className="text-2xl font-bold">{item.value}</p>
                  <p className="text-xs font-medium opacity-70">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
