import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, CreditCard, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

export default function PaymentModal() {
  const { paymentModalOpen, setPaymentModalOpen, cartTotal, cart } = useShop();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const delivery = cartTotal >= 999 ? 0 : 49;
  const total = cartTotal + delivery;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSuccess(true);
  };

  const handleClose = () => {
    setPaymentModalOpen(false);
    setTimeout(() => {
      setSuccess(false);
      setCardNumber("");
      setExpiry("");
      setCvv("");
      setCardName("");
    }, 300);
  };

  return (
    <Dialog open={paymentModalOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" data-ocid="payment.modal">
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
              data-ocid="payment.success_state"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Payment Successful!
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your order for ₹{total.toLocaleString("en-IN")} has been placed
                successfully.
              </p>
              <Button
                onClick={handleClose}
                className="bg-shop-blue text-white rounded-full px-8"
                data-ocid="payment.close_button"
              >
                Continue Shopping
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <DialogHeader className="mb-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-green-600" />
                  <DialogTitle>Secure Payment</DialogTitle>
                </div>
                <p className="text-sm text-muted-foreground">
                  {cart.length} item(s) · Total:{" "}
                  <span className="font-bold text-foreground">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </p>
              </DialogHeader>

              <form onSubmit={handlePay} className="space-y-4">
                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Card Number
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(formatCardNumber(e.target.value))
                      }
                      placeholder="1234 5678 9012 3456"
                      required
                      data-ocid="payment.card_input"
                    />
                    <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs font-semibold text-gray-600 uppercase">
                      Expiry
                    </Label>
                    <Input
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      required
                      className="mt-1"
                      data-ocid="payment.expiry_input"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-semibold text-gray-600 uppercase">
                      CVV
                    </Label>
                    <Input
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                      }
                      placeholder="123"
                      required
                      className="mt-1"
                      data-ocid="payment.cvv_input"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Name on Card
                  </Label>
                  <Input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Full name as on card"
                    required
                    className="mt-1"
                    data-ocid="payment.name_input"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-shop-orange hover:opacity-90 text-white font-bold uppercase rounded-full py-5"
                  data-ocid="payment.submit_button"
                >
                  {loading
                    ? "Processing..."
                    : `PAY ₹${total.toLocaleString("en-IN")}`}
                </Button>

                <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" /> 256-bit SSL encrypted & secure
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
