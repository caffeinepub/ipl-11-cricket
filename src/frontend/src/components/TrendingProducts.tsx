import { useShop } from "../context/ShopContext";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function TrendingProducts() {
  const { selectedCategory, searchQuery } = useShop();

  let filtered = products;
  if (selectedCategory) {
    filtered = products.filter((p) => p.category === selectedCategory);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }

  const title = selectedCategory
    ? `${selectedCategory === "Home" ? "HOME DECOR" : selectedCategory.toUpperCase()} COLLECTION`
    : "TRENDING PRODUCTS";

  return (
    <section id="trending" className="py-10 px-4 md:px-8 bg-shop-gray">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-foreground">
            {title}
          </h2>
          {selectedCategory && (
            <span className="text-sm text-gray-500">
              {filtered.length} products
            </span>
          )}
        </div>
        {filtered.length === 0 ? (
          <div
            className="text-center py-16 text-gray-500"
            data-ocid="products.empty_state"
          >
            <p className="text-lg">No products found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
