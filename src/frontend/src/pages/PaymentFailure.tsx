import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import { motion } from "motion/react";

export default function PaymentFailure() {
  return (
    <div className="min-h-screen bg-shop-gray flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md bg-white rounded-2xl p-10 shadow-card"
        data-ocid="payment_failure.section"
      >
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-destructive" />
        </div>
        <h1 className="font-extrabold text-3xl uppercase text-foreground mb-3">
          Payment Failed
        </h1>
        <p className="text-muted-foreground mb-8">
          Something went wrong with your payment. Please try again or use a
          different payment method.
        </p>
        <Button
          asChild
          className="bg-shop-blue text-white font-bold uppercase rounded-full px-8 hover:opacity-90"
        >
          <a href="/cart">Try Again</a>
        </Button>
      </motion.div>
    </div>
  );
}
