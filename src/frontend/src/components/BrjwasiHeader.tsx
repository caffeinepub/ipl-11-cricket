import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  LogOut,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
} from "lucide-react";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

const navCategories = [
  { label: "Men", cat: "Men" },
  { label: "Women", cat: "Women" },
  { label: "Kids", cat: "Kids" },
  { label: "Home Decor", cat: "Home" },
];

export default function BrjwasiHeader() {
  const {
    cartCount,
    user,
    setLoginModalOpen,
    logout,
    selectedCategory,
    setSelectedCategory,
  } = useShop();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate({ to: "/" });
      setSelectedCategory(null);
    }
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    navigate({ to: "/" });
  };

  const handleHomeClick = () => {
    setSelectedCategory(null);
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top utility strip */}
      <div className="bg-shop-dark py-1.5 text-center">
        <p className="text-xs text-gray-300 tracking-wide">
          🎉 Professional E-commerce Shopping Platform &nbsp;|&nbsp; Free
          Delivery over ₹999
        </p>
      </div>

      {/* Primary header */}
      <div className="bg-white py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            onClick={handleHomeClick}
            className="flex items-center gap-2"
          >
            <ShoppingBag className="w-8 h-8 text-shop-orange" />
            <span className="text-2xl font-bold text-shop-blue">Brjwasi</span>
          </button>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-sm text-gray-700">
                  <User className="w-4 h-4 text-shop-blue" />
                  <span className="hidden sm:inline font-medium">
                    Hi, {user.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-shop-orange transition-colors"
                  data-ocid="header.logout_button"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="flex items-center gap-2 text-gray-700 hover:text-shop-blue transition-colors"
                data-ocid="header.login_button"
              >
                <User className="w-5 h-5" />
                <span className="text-sm hidden sm:inline font-medium">
                  Log In / Sign Up
                </span>
              </button>
            )}

            <Link
              to="/cart"
              className="flex items-center gap-2 text-gray-700 hover:text-shop-blue transition-colors"
              data-ocid="header.cart_link"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-shop-orange text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-sm hidden sm:inline font-medium">
                {cartCount} Items
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="bg-shop-blue">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center">
            <button
              type="button"
              onClick={handleHomeClick}
              className={cn(
                "px-4 py-3 text-white text-sm font-medium transition-colors",
                !selectedCategory ? "bg-shop-orange" : "hover:bg-white/10",
              )}
              data-ocid="nav.home_link"
            >
              Home
            </button>
            {navCategories.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleCategoryClick(item.cat)}
                className={cn(
                  "px-4 py-3 text-white text-sm font-medium transition-colors hidden md:block",
                  selectedCategory === item.cat
                    ? "bg-shop-orange"
                    : "hover:bg-white/10",
                )}
                data-ocid={`nav.${item.label.toLowerCase().replace(" ", "-")}_link`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="px-4 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors hidden md:flex items-center gap-1"
            >
              Categories <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex items-center my-2">
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="rounded-l-full px-4 py-1.5 text-sm text-gray-800 outline-none w-36 md:w-56 border-0"
              data-ocid="nav.search_input"
            />
            <button
              type="submit"
              className="bg-shop-orange rounded-r-full px-3 py-1.5 text-white hover:opacity-90 transition-opacity"
              data-ocid="nav.search_button"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}
