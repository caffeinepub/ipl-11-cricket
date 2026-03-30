import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useGetTeams } from "../hooks/useQueries";

export default function TeamsSection() {
  const { data: teams = [], isLoading } = useGetTeams();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const displayTeams =
    teams.length > 0
      ? teams
      : [
          {
            id: 1n,
            name: "Mumbai Indians",
            shortCode: "MI",
            city: "Mumbai",
            colorHex: "#005DA0",
            played: 14n,
            won: 10n,
            lost: 4n,
            points: 20n,
          },
          {
            id: 2n,
            name: "Chennai Super Kings",
            shortCode: "CSK",
            city: "Chennai",
            colorHex: "#FFFF3C",
            played: 14n,
            won: 9n,
            lost: 5n,
            points: 18n,
          },
          {
            id: 3n,
            name: "Royal Challengers",
            shortCode: "RCB",
            city: "Bangalore",
            colorHex: "#EC1C24",
            played: 14n,
            won: 7n,
            lost: 7n,
            points: 14n,
          },
          {
            id: 4n,
            name: "Kolkata Knight Riders",
            shortCode: "KKR",
            city: "Kolkata",
            colorHex: "#3A225D",
            played: 14n,
            won: 8n,
            lost: 6n,
            points: 16n,
          },
          {
            id: 5n,
            name: "Delhi Capitals",
            shortCode: "DC",
            city: "Delhi",
            colorHex: "#17449B",
            played: 14n,
            won: 6n,
            lost: 8n,
            points: 12n,
          },
          {
            id: 6n,
            name: "Punjab Kings",
            shortCode: "PBKS",
            city: "Mohali",
            colorHex: "#DCDDDF",
            played: 14n,
            won: 5n,
            lost: 9n,
            points: 10n,
          },
        ];

  return (
    <section id="teams" className="py-20 px-4" data-ocid="teams.section">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="section-heading mb-0">Team Management</h2>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border bg-card hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Scroll left"
              data-ocid="teams.pagination_prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border bg-card hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Scroll right"
              data-ocid="teams.pagination_next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-hide pb-4"
        >
          {isLoading
            ? ["skel-1", "skel-2", "skel-3", "skel-4"].map((skId) => (
                <Skeleton
                  key={skId}
                  className="flex-shrink-0 w-64 h-48 rounded-2xl bg-muted"
                  data-ocid="teams.loading_state"
                />
              ))
            : displayTeams.map((team, i) => (
                <motion.div
                  key={team.id.toString()}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="flex-shrink-0 w-64 bg-card border border-border rounded-2xl overflow-hidden hover:scale-105 transition-transform cursor-pointer"
                  style={{
                    borderTop: `3px solid ${team.colorHex || "#FF7A1A"}`,
                  }}
                  data-ocid={`teams.item.${i + 1}`}
                >
                  <div
                    className="p-5"
                    style={{
                      background: `linear-gradient(135deg, ${team.colorHex || "#FF7A1A"}15, transparent)`,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-extrabold font-display"
                        style={{
                          backgroundColor: team.colorHex || "#FF7A1A",
                          color: "#fff",
                        }}
                      >
                        {team.shortCode.slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-display font-extrabold text-sm uppercase tracking-wide text-foreground leading-tight">
                          {team.name}
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          {team.city}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      {[
                        { label: "P", value: team.played },
                        { label: "W", value: team.won },
                        { label: "L", value: team.lost },
                        { label: "Pts", value: team.points },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="bg-muted/30 rounded-lg py-2"
                        >
                          <div className="text-xs text-muted-foreground uppercase">
                            {stat.label}
                          </div>
                          <div
                            className="text-sm font-bold font-display"
                            style={{ color: team.colorHex || "#FF7A1A" }}
                          >
                            {stat.value.toString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
