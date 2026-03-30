import { ShoppingBag } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const footerLinks = {
  Company: ["About Us", "Careers", "Press", "Blog"],
  "Customer Service": [
    "Track Order",
    "Returns & Refunds",
    "Shipping Policy",
    "FAQ",
  ],
  Shop: ["Men", "Women", "Kids", "Home Decor"],
  Connect: ["Contact Us", "Store Locator", "Affiliate Program", "Gift Cards"],
};

export default function BrjwasiFooter() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-shop-blue-dark text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="w-7 h-7 text-shop-orange" />
              <span className="text-xl font-bold">Brjwasi</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              India's trusted fashion destination. Quality products, affordable
              prices.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                <SiX className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                <SiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="/"
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs">
            © {year} Brjwasi. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
