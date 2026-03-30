import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useShop } from "../context/ShopContext";

const categories = [
  {
    name: "Men",
    emoji: "👔",
    gradient: "from-blue-600 to-blue-800",
    desc: "Shirts, Jeans, Sneakers",
  },
  {
    name: "Women",
    emoji: "👗",
    gradient: "from-pink-500 to-rose-600",
    desc: "Kurtis, Sarees, Dresses",
  },
  {
    name: "Kids",
    emoji: "🧒",
    gradient: "from-yellow-400 to-orange-500",
    desc: "T-Shirts, Bags, Shoes",
  },
  {
    name: "Home",
    emoji: "🏠",
    gradient: "from-emerald-500 to-teal-600",
    desc: "Bedsheets, Cookware",
    label: "Home Decor",
  },
];

export default function CategorySection() {
  const navigate = useNavigate();
  const { setSelectedCategory } = useShop();

  const handleClick = (cat: string) => {
    setSelectedCategory(cat);
    navigate({ to: "/" });
    setTimeout(() => {
      document
        .getElementById("trending")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section className="py-10 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-center text-foreground mb-8">
          SHOP BY CATEGORY
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.name}
              onClick={() => handleClick(cat.name)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`bg-gradient-to-br ${cat.gradient} rounded-xl p-6 text-white text-center shadow-card hover:shadow-lg transition-shadow`}
              data-ocid={`category.${cat.name.toLowerCase()}_button`}
            >
              <div className="text-5xl mb-3">{cat.emoji}</div>
              <h3 className="text-lg font-bold mb-1">
                {cat.label ?? cat.name}
              </h3>
              <p className="text-xs text-white/80">{cat.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
