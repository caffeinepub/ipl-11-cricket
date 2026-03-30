import { cn } from "@/lib/utils";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useShop } from "../context/ShopContext";
import type { Product } from "../data/products";
import { getProductImage } from "../data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5"
          style={{
            fill:
              i <= Math.round(rating)
                ? "oklch(var(--shop-star))"
                : "transparent",
            color:
              i <= Math.round(rating) ? "oklch(var(--shop-star))" : "#D1D5DB",
          }}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const isWishlisted = wishlist.has(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, { duration: 2000 });
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-lg shadow-card overflow-hidden group hover:shadow-lg transition-shadow duration-300"
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden bg-shop-gray"
        style={{ paddingBottom: "100%" }}
      >
        <img
          src={getProductImage(product.id)}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-2.5 right-2.5 bg-white rounded-full p-1.5 shadow-md hover:scale-110 transition-transform"
          data-ocid={`products.toggle.${index + 1}`}
        >
          <Heart
            className="w-4 h-4"
            style={{
              fill: isWishlisted ? "oklch(var(--shop-orange))" : "transparent",
              color: isWishlisted ? "oklch(var(--shop-orange))" : "#9CA3AF",
            }}
          />
        </button>
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 bg-shop-orange text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {product.badge}
          </span>
        )}
        {/* Discount */}
        <span className="absolute bottom-2.5 left-2.5 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
          {discount}% OFF
        </span>
      </div>

      {/* Details */}
      <div className="p-3">
        <p className="text-xs text-gray-500 mb-0.5">{product.category}</p>
        <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-base font-bold text-foreground">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className={cn(
            "w-full py-2 text-xs font-bold uppercase tracking-wide rounded transition-colors duration-200",
            "bg-shop-orange text-white hover:opacity-90 flex items-center justify-center gap-1.5",
          )}
          data-ocid={`products.primary_button.${index + 1}`}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          ADD TO CART
        </button>
      </div>
    </motion.div>
  );
}
