import { ShieldCheck } from "lucide-react";

const paymentMethods = [
  { name: "UPI", color: "text-blue-700 bg-blue-50" },
  { name: "Visa", color: "text-blue-800 bg-blue-50" },
  { name: "Mastercard", color: "text-red-700 bg-red-50" },
  { name: "RuPay", color: "text-green-700 bg-green-50" },
  { name: "Net Banking", color: "text-purple-700 bg-purple-50" },
  { name: "Paytm", color: "text-blue-600 bg-blue-50" },
  { name: "PhonePe", color: "text-indigo-700 bg-indigo-50" },
  { name: "EMI", color: "text-orange-700 bg-orange-50" },
];

export default function TrustStrip() {
  return (
    <section className="py-6 px-4 md:px-8 bg-gray-50 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex items-center gap-2 text-shop-blue shrink-0">
            <ShieldCheck className="w-6 h-6" />
            <span className="font-bold text-sm">Secure Online Payments</span>
          </div>
          <div className="w-px h-8 bg-border hidden md:block" />
          <div className="flex flex-wrap items-center justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method.name}
                className={`px-3 py-1.5 text-xs font-bold rounded border border-current/20 ${method.color}`}
              >
                {method.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
