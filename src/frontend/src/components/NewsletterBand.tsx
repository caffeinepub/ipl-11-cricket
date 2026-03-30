import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function NewsletterBand() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success("🎉 Subscribed! Get 10% off your first order.");
      setEmail("");
    }
  };

  return (
    <section className="bg-shop-blue py-12 px-4 md:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <Mail className="w-10 h-10 text-white/60 mx-auto mb-4" />
        <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide mb-2">
          Subscribe & Save 10%
        </h2>
        <p className="text-white/70 text-sm mb-6">
          Get exclusive deals, new arrivals and style tips delivered to your
          inbox.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 rounded-l-full px-5 py-2.5 text-sm text-gray-800 outline-none border-0"
            data-ocid="newsletter.input"
          />
          <button
            type="submit"
            className="bg-shop-orange text-white rounded-r-full px-6 py-2.5 text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5"
            data-ocid="newsletter.submit_button"
          >
            SUBSCRIBE <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
