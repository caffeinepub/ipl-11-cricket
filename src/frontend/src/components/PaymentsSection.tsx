import { Button } from "@/components/ui/button";
import {
  CreditCard,
  Globe,
  Loader2,
  Lock,
  Smartphone,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { ShoppingItem } from "../backend";
import {
  useCreateCheckoutSession,
  useIsStripeConfigured,
} from "../hooks/useQueries";

const PAYMENT_OPTIONS = [
  {
    id: "premium",
    title: "Premium Access",
    price: 499,
    currency: "INR",
    description: "Full season access, HD streams, analytics",
    icon: Star,
    color: "#FFD700",
    priceInCents: 49900n,
  },
  {
    id: "entry",
    title: "Entry Fee",
    price: 199,
    currency: "INR",
    description: "Match day entry, digital ticket",
    icon: Trophy,
    color: "#FF7A1A",
    priceInCents: 19900n,
  },
  {
    id: "team_reg",
    title: "Team Registration",
    price: 999,
    currency: "INR",
    description: "Register your team for IPL 11 season",
    icon: Users,
    color: "#33C36B",
    priceInCents: 99900n,
  },
];

export default function PaymentsSection() {
  const { data: isStripeConfigured } = useIsStripeConfigured();
  const createCheckout = useCreateCheckoutSession();

  const handlePay = async (option: (typeof PAYMENT_OPTIONS)[0]) => {
    if (!isStripeConfigured) {
      toast.info("Payment Coming Soon", {
        description: "Online payment will be available shortly. Stay tuned!",
      });
      return;
    }

    const item: ShoppingItem = {
      productName: option.title,
      productDescription: option.description,
      priceInCents: option.priceInCents,
      quantity: 1n,
      currency: "inr",
    };

    try {
      const session = await createCheckout.mutateAsync([item]);
      if (!session?.url) throw new Error("Missing checkout URL");
      window.location.href = session.url;
    } catch (err: any) {
      toast.error("Payment Failed", {
        description: err.message || "Please try again.",
      });
    }
  };

  return (
    <section id="payments" className="py-20 px-4" data-ocid="payments.section">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="section-heading mb-0">Payments</h2>
        </div>

        {/* Main Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card mb-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-5 h-5 text-primary" />
                  <span className="text-primary font-bold uppercase text-sm tracking-widest">
                    Secure Payments
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-foreground mb-2">
                  Join IPL 11 Today
                </h3>
                <p className="text-muted-foreground text-sm">
                  Choose your plan and be part of the biggest cricket league.
                  All payments are secured with industry-standard encryption.
                </p>
              </div>
              {/* Payment icons */}
              <div className="flex items-center gap-3 flex-wrap">
                {[
                  { label: "VISA", color: "#1A1F71" },
                  { label: "MC", color: "#EB001B" },
                  { label: "UPI", color: "#5C5C5C" },
                  { label: "PP", color: "#003087" },
                ].map((pm) => (
                  <div
                    key={pm.label}
                    className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs font-extrabold font-display tracking-wide"
                    style={{ color: "white" }}
                  >
                    {pm.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PAYMENT_OPTIONS.map((option, i) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col hover:border-primary/30 transition-colors"
                data-ocid={`payments.item.${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: `${option.color}20`,
                    border: `1px solid ${option.color}40`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: option.color }} />
                </div>
                <div className="font-display font-extrabold text-lg uppercase text-foreground mb-1">
                  {option.title}
                </div>
                <div className="text-muted-foreground text-sm mb-4 flex-1">
                  {option.description}
                </div>
                <div className="flex items-baseline gap-1 mb-5">
                  <span
                    className="text-3xl font-extrabold font-display"
                    style={{ color: option.color }}
                  >
                    ₹{option.price}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    / {option.currency}
                  </span>
                </div>
                <Button
                  onClick={() => handlePay(option)}
                  disabled={createCheckout.isPending}
                  className="w-full font-bold uppercase tracking-wide rounded-full"
                  style={{ backgroundColor: option.color, color: "#fff" }}
                  data-ocid={`payments.primary_button.${i + 1}`}
                >
                  {createCheckout.isPending ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <CreditCard className="w-4 h-4 mr-2" />
                  )}
                  Pay Now
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
