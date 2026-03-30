import { Button } from "@/components/ui/button";
import { Play, Users } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function HeroSection() {
  const { login, identity } = useInternetIdentity();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/ipl-hero-stadium.dim_1920x900.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/80 via-[#0B1220]/70 to-[#0B1220]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/50 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest">
            Season 2026 • Live Now
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl uppercase leading-tight mb-6 text-white">
            IPL 11: Experience
            <br />
            <span className="text-primary">The Cricket Fever</span>
            <br />
            Live!
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Watch real-time scores, explore team stats, track player
            performance, and be part of the biggest cricket league in the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wide rounded-full px-8 shadow-glow"
              data-ocid="hero.primary_button"
            >
              <a href="#live-scores">
                <Play className="w-5 h-5 mr-2" />
                View Live Scores
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide rounded-full px-8"
              onClick={() => !identity && login()}
              data-ocid="hero.secondary_button"
            >
              <Users className="w-5 h-5 mr-2" />
              {identity ? "Explore Teams" : "Join Now"}
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
        >
          {[
            { value: "10", label: "Teams" },
            { value: "74", label: "Matches" },
            { value: "200+", label: "Players" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-extrabold text-primary">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
          <div className="w-1 h-3 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
