import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useShop } from "../context/ShopContext";

const slides = [
  {
    id: 1,
    headline: "SUMMER STYLE REVIVAL!",
    subtext: "Up to 70% off on Men's Fashion — Shop the Latest Trends",
    cta: "SHOP NOW",
    cat: "Men",
    gradient: "from-blue-900 via-blue-700 to-indigo-600",
  },
  {
    id: 2,
    headline: "NEW WOMEN'S COLLECTION",
    subtext: "Ethnic wear, sarees, kurtis & more — Celebrate every occasion",
    cta: "EXPLORE NOW",
    cat: "Women",
    gradient: "from-pink-800 via-rose-600 to-orange-500",
  },
  {
    id: 3,
    headline: "KIDS FASHION 2025 🎉",
    subtext: "Comfortable, colorful & fun — Dress your little ones in style",
    cta: "SHOP KIDS",
    cat: "Kids",
    gradient: "from-emerald-700 via-teal-600 to-cyan-500",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const { setSelectedCategory } = useShop();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const handleShopNow = (cat: string) => {
    setSelectedCategory(cat);
    navigate({ to: "/" });
    setTimeout(() => {
      document
        .getElementById("trending")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div
      className="relative overflow-hidden"
      style={{ height: "420px" }}
      data-ocid="hero.section"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-gradient-to-r ${slides[current].gradient} flex items-center`}
        >
          <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
            <div className="max-w-lg">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-sm font-medium uppercase tracking-widest mb-3"
              >
                Brjwasi Exclusive
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-extrabold text-white uppercase leading-tight mb-4"
              >
                {slides[current].headline}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/90 text-base mb-8"
              >
                {slides[current].subtext}
              </motion.p>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => handleShopNow(slides[current].cat)}
                className="bg-white text-shop-blue font-bold px-8 py-3 rounded-full hover:bg-shop-orange hover:text-white transition-colors duration-200 text-sm tracking-wide"
                data-ocid="hero.primary_button"
              >
                {slides[current].cta}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
        data-ocid="hero.pagination_prev"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
        data-ocid="hero.pagination_next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-7" : "bg-white/50 w-2.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
