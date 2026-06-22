import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  MapPin,
  TreeDeciduous,
  ClipboardList,
  ServerCog,
} from "lucide-react";
import { getAnimalImage } from "../utils/cardImages";
import Slider from "../components/Slider";
import Footer from "../components/Footer";

const stats = [
  { label: "Resident Animals", value: "75", icon: ArrowRight },
  { label: "Species in Care", value: "21", icon: ShieldCheck },
  { label: "Habitat Zones", value: "28", icon: MapPin },
  { label: "Care Team Members", value: "33", icon: HeartPulse },
];

const gallery = [
  { name: "Raju", species: "Bengal Tiger", habitat: "North Wing Zone A" },
  { name: "Gaja", species: "Asian Elephant", habitat: "North Wing Zone A" },
  { name: "Himani", species: "Snow Leopard", habitat: "Snow Ridge Zone G" },
  { name: "Gauri", species: "Indian Rhino", habitat: "River Delta Zone I" },
  { name: "Ullu", species: "Barn Owl", habitat: "Rocky Plateau Zone N" },
  {
    name: "Nagraj",
    species: "Indian Python",
    habitat: "Central Canopy Zone E",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

function GalleryCard({ animal, cover, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [15, -15]);
  const rotateY = useTransform(x, [0, 1], [-15, 15]);
  const translateX = useTransform(x, [0, 1], [-6, 6]);
  const translateY = useTransform(y, [0, 1], [-6, 6]);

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
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.08 }}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          boxShadow: "0 25px 50px rgba(46,125,50,0.15)",
        }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[2rem] border border-white/50 bg-white/90 shadow-xl cursor-pointer"
      >
        <div className="h-56 overflow-hidden">
          <img
            src={cover}
            alt={animal.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 text-left" style={{ transform: "translateZ(20px)" }}>
          <p className="text-lg font-semibold text-[#1E4D2B] mb-1">
            {animal.name}
          </p>
          <p className="text-sm text-gray-600 mb-2">
            {animal.species}
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-[#2E7D32] font-semibold">
            {animal.habitat}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <div className="relative">
        <Slider />
      </div>

      <section className="relative z-20 -mt-10 sm:-mt-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-[2rem] bg-white/90 shadow-2xl border border-white/50 px-6 py-7 sm:px-10 sm:py-9">
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="text-[#1E4D2B] text-2xl sm:text-4xl font-bold text-center leading-tight"
          >
            Caring for Rescued Wildlife Across Forests, Wetlands and Alpine
            Habitats
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-4 text-center text-gray-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed"
          >
            Explore named residents, recovery records, habitat zones and the
            care teams that keep this sanctuary running every day.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-6 flex gap-4 flex-wrap justify-center"
          >
            <Link
              to="/animals"
              className="px-6 py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-semibold rounded-full hover:shadow-[0_0_15px_rgba(46,125,50,0.35)] transition-all text-sm sm:text-base inline-flex items-center gap-2"
            >
              Meet the Residents
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/habitats"
              className="px-6 py-3 bg-[#E8F5E9]/60 backdrop-blur-sm border border-[#A5D6A7]/30 text-[#1E4D2B] font-semibold rounded-full hover:bg-[#E8F5E9]/80 transition-colors text-sm sm:text-base inline-flex items-center gap-2"
            >
              Explore Habitat Zones
              <MapPin className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="inline-block px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/25 text-sm font-semibold rounded-full mb-4">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E4D2B] mb-5 leading-tight">
                A Living Sanctuary Built Around Rescue, Recovery and Long-Term
                Care
              </h2>
              <p className="text-gray-600 mb-5 leading-relaxed">
                This sanctuary is designed to feel like a real operational
                reserve, with separate habitat zones, medical histories, rescue
                intakes, resident naming records and daily care workflows
                tracked in one place.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From Tiger Valley and Elephant Grove to the Snow Ridge and Rhino
                Basin, each section reflects the kind of species-specific care a
                modern wildlife sanctuary needs.
              </p>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-semibold hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all"
              >
                View Dashboard →
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={2}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: "Advanced Medical Care",
                  desc: "State-of-art veterinary facilities",
                },
                {
                  icon: TreeDeciduous,
                  title: "Named Habitat Zones",
                  desc: "Distinct forest, wetland, alpine and scrub enclosures",
                },
                {
                  icon: ClipboardList,
                  title: "Rescue Case Tracking",
                  desc: "Historical records for treatment, rehabilitation and recovery",
                },
                {
                  icon: ServerCog,
                  title: "Resident Database",
                  desc: "Live records for animals, staff, visitors and medical logs",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className="bg-white/50 backdrop-blur-md rounded-[2rem] p-6 shadow-lg border border-white/50"
                  >
                    <div className="inline-flex items-center justify-center rounded-3xl bg-[#E8F5E9]/50 backdrop-blur-sm p-3 text-[#2E7D32] mb-3">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-[#1E4D2B] text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-xs">{item.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/50 backdrop-blur-md border border-white/50 rounded-[2.5rem] p-8 sm:p-12 shadow-xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <stat.icon className="mx-auto text-[#2E7D32] w-10 h-10 mb-4" />
                  <p className="text-3xl font-bold text-[#1E4D2B] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[#5D4037] text-sm font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wildlife Gallery */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] border border-[#2E7D32]/25 text-sm font-semibold rounded-full mb-4">
              Wildlife Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E4D2B]">
              Meet Our Residents
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              These featured residents come directly from the sanctuary roster
              and give the homepage a more authentic feel.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((animal, i) => {
              const cover = getAnimalImage({
                name: animal.name,
                species: animal.species,
                habitat: animal.habitat,
              });
              return (
                <GalleryCard
                  key={i}
                  animal={animal}
                  cover={cover}
                  index={i}
                />
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/animals"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white rounded-full font-semibold hover:shadow-[0_0_15px_rgba(46,125,50,0.3)] transition-all shadow-lg"
            >
              View All Animals →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
