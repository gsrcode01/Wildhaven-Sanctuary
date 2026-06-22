import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { motion } from "framer-motion";
import {
  TreeDeciduous,
  ShieldCheck,
  Snowflake,
  Droplet,
  Feather,
} from "lucide-react";

const slides = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Tiger Valley Rescue Zone",
    subtitle:
      "Raju, Shera and Durga lead our flagship big-cat conservation program.",
    image: "/forest_gallery/forest_1.png",
  },
  {
    id: 2,
    icon: Droplet,
    title: "Elephant Rehabilitation Grove",
    subtitle:
      "Gaja, Laxmi and Surya live in spacious forest enclosures with daily medical monitoring.",
    image: "/forest_gallery/forest_2.png",
  },
  {
    id: 3,
    icon: Snowflake,
    title: "Snow Ridge Habitat",
    subtitle:
      "Himani and Badal represent our alpine rescue and recovery initiative.",
    image: "/forest_gallery/forest_3.png",
  },
  {
    id: 4,
    icon: Droplet,
    title: "River Delta Rhino Basin",
    subtitle:
      "Gauri and Vikram thrive in protected wetlands designed for long-term species recovery.",
    image: "/forest_gallery/forest_4.png",
  },
  {
    id: 5,
    icon: Feather,
    title: "Canopy and Nocturnal Aviary",
    subtitle:
      "Krish, Poonam, Ullu and Nisha anchor our bird rescue, flight recovery and habitat education wing.",
    image: "/forest_gallery/forest_5.png",
  },
];

export default function Slider() {
  return (
    <div className="relative w-full h-[72vh] min-h-[560px] md:h-[85vh]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="w-full h-full wildlife-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full flex items-center justify-center relative overflow-hidden bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Dark luxury overlay for readability and premium contrast */}
              <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.5px]" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_50%)]" />
              <div className="absolute inset-0 flex items-center justify-center opacity-15">
                <div className="h-80 w-80 rounded-full border border-white/10 bg-white/5 blur-3xl" />
              </div>

              {/* Content overlay */}
              <div className="relative z-10 text-center text-white px-6 pt-24 pb-32 md:pb-24 max-w-5xl mx-auto">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="mx-auto mb-5 inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-white shadow-2xl"
                >
                  <slide.icon className="w-10 h-10" />
                </motion.div>

                <motion.h2
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg leading-tight"
                >
                  {slide.title}
                </motion.h2>

                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-white/85 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-3xl mx-auto"
                >
                  {slide.subtitle}
                </motion.p>
              </div>

              {/* Dark overlay gradient bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .wildlife-swiper .swiper-button-next,
        .wildlife-swiper .swiper-button-prev {
          color: white;
          background: rgba(46, 125, 50, 0.6);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          backdrop-filter: blur(4px);
        }
        .wildlife-swiper .swiper-button-next::after,
        .wildlife-swiper .swiper-button-prev::after {
          font-size: 16px;
          font-weight: bold;
        }
        .wildlife-swiper .swiper-pagination {
          bottom: 64px !important;
        }
        .wildlife-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.65;
        }
        .wildlife-swiper .swiper-pagination-bullet-active {
          background: #2E7D32;
          opacity: 1;
          transform: scale(1.3);
        }
      `}</style>
    </div>
  );
}
