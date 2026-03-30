import { Button } from "@/components/ui/button";
import { CheckCircle, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-shop-gray flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md bg-white rounded-2xl p-10 shadow-card"
        data-ocid="payment_success.section"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="font-extrabold text-3xl uppercase text-foreground mb-3">
          Payment Successful!
        </h1>
        <p className="text-muted-foreground mb-8">
          Thank you for shopping with Brjwasi! Your order has been placed and
          will be delivered soon.
        </p>
        <Button
          asChild
          className="bg-shop-orange text-white font-bold uppercase rounded-full px-8 hover:opacity-90"
        >
          <a href="/">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Continue Shopping
          </a>
        </Button>
      </motion.div>
    </div>
  );
}
