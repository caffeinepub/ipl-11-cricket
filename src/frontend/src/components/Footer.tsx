import { Trophy } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "ipl11.app";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const links = [
    { label: "Live Scores", href: "#live-scores" },
    { label: "Teams", href: "#teams" },
    { label: "Players", href: "#players" },
    { label: "Sessions", href: "#sessions" },
    { label: "Payments", href: "#payments" },
  ];

  const socials = [
    { Icon: SiInstagram, href: "#", label: "Instagram" },
    { Icon: SiX, href: "#", label: "X (Twitter)" },
    { Icon: SiFacebook, href: "#", label: "Facebook" },
    { Icon: SiYoutube, href: "#", label: "YouTube" },
  ];

  return (
    <footer
      className="bg-[#0F1A2B] border-t border-border"
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-glow">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-extrabold text-xl uppercase tracking-wider">
                IPL <span className="text-primary">11</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The ultimate platform for IPL 11 cricket fans. Live scores, team
              stats, player profiles, and online payments.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} IPL 11 Cricket. All rights reserved.</span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
