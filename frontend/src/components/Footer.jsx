import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#1B5E20] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#4CAF50]/10 flex items-center justify-center text-[#1B5E20] font-bold text-lg">
                WS
              </div>
              <div>
                <h3 className="text-xl font-bold">Wildlife Sanctuary</h3>
                <p className="text-[#A5D6A7] text-sm">
                  Database Management System
                </p>
              </div>
            </div>
            <p className="text-[#C8E6C9] text-sm leading-relaxed max-w-sm">
              Dedicated to protecting and preserving wildlife through modern
              technology and data-driven sanctuary management. Every animal
              deserves care.
            </p>
            <div className="flex gap-3 mt-5">
              {["Habitat", "Rescue", "Recovery", "Care"].map((label, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="px-3 py-1 rounded-full bg-white/10 text-[#C8E6C9] text-xs uppercase tracking-[0.24em]"
                >
                  {label}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#4CAF50] font-semibold mb-4 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/animals", label: "Animals" },
                { to: "/species", label: "Species" },
                { to: "/habitats", label: "Habitats" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#C8E6C9] hover:text-[#4CAF50] text-sm transition-colors duration-200 flex items-center gap-1"
                  >
                    <span className="text-[#4CAF50]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Management */}
          <div>
            <h4 className="text-[#4CAF50] font-semibold mb-4 uppercase tracking-wider text-sm">
              Management
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/staff", label: "Staff" },
                { to: "/visitors", label: "Visitors" },
                { to: "/medical-records", label: "Medical Records" },
                { to: "/dashboard", label: "Dashboard" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#C8E6C9] hover:text-[#4CAF50] text-sm transition-colors duration-200 flex items-center gap-1"
                  >
                    <span className="text-[#4CAF50]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2E7D32] mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A5D6A7] text-sm">
            © 2025 Wildlife Sanctuary DBMS. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#4CAF50] rounded-full animate-pulse"></span>
            <span className="text-[#A5D6A7] text-sm">System Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
