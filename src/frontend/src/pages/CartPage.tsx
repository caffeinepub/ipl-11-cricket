import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useShop } from "../context/ShopContext";
import { getProductImage } from "../data/products";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
    setPaymentModalOpen,
  } = useShop();
  const delivery = cartTotal >= 999 ? 0 : 49;
  const total = cartTotal + delivery;

  return (
    <div className="min-h-[60vh] bg-shop-gray py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            to="/"
            className="text-shop-blue hover:text-shop-orange transition-colors"
            data-ocid="cart.back_button"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-extrabold uppercase">Shopping Cart</h1>
          {cartCount > 0 && (
            <span className="bg-shop-orange text-white text-sm font-bold px-2.5 py-0.5 rounded-full">
              {cartCount} items
            </span>
          )}
        </div>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
            data-ocid="cart.empty_state"
          >
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-500 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              Add some products to get started
            </p>
            <Link to="/">
              <Button
                className="bg-shop-blue text-white rounded-full px-8"
                data-ocid="cart.primary_button"
              >
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-3">
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-xl p-4 shadow-card flex gap-4"
                    data-ocid={`cart.item.${idx + 1}`}
                  >
                    <img
                      src={getProductImage(item.product.id)}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500">
                        {item.product.category}
                      </p>
                      <h3 className="text-sm font-semibold text-foreground mt-0.5 truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-base font-bold text-foreground mt-1">
                        ₹{item.product.price.toLocaleString("en-IN")}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                            data-ocid={`cart.secondary_button.${idx + 1}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                            data-ocid={`cart.primary_button.${idx + 1}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-destructive transition-colors"
                          data-ocid={`cart.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-5 shadow-card sticky top-36">
                <h2 className="text-base font-bold uppercase mb-4 pb-3 border-b border-border">
                  Order Summary
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Subtotal ({cartCount} items)
                    </span>
                    <span className="font-medium">
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    {delivery === 0 ? (
                      <span className="text-green-600 font-medium">FREE</span>
                    ) : (
                      <span className="font-medium">₹{delivery}</span>
                    )}
                  </div>
                  {delivery > 0 && (
                    <p className="text-xs text-muted-foreground bg-secondary rounded px-2 py-1">
                      Add ₹{(999 - cartTotal).toLocaleString("en-IN")} more for
                      free delivery
                    </p>
                  )}
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-lg">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={() => setPaymentModalOpen(true)}
                  className="w-full mt-5 bg-shop-orange hover:opacity-90 text-white font-bold uppercase rounded-full py-5"
                  data-ocid="cart.submit_button"
                >
                  PROCEED TO CHECKOUT
                </Button>
                <Link to="/">
                  <Button
                    variant="outline"
                    className="w-full mt-2 rounded-full"
                    data-ocid="cart.secondary_button"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
