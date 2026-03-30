import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import type { Team } from "../backend";
import { useGetPlayers, useGetTeams } from "../hooks/useQueries";

function getTeam(teams: Team[], id: bigint) {
  return teams.find((t) => t.id === id);
}

export default function PlayersSection() {
  const { data: players = [], isLoading } = useGetPlayers();
  const { data: teams = [] } = useGetTeams();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  const displayPlayers =
    players.length > 0
      ? players
      : [
          {
            id: 1n,
            name: "Rohit Sharma",
            teamId: 1n,
            role: "Batsman",
            nationality: "India",
            matches: 245n,
            runs: 6211n,
            wickets: 15n,
          },
          {
            id: 2n,
            name: "Virat Kohli",
            teamId: 3n,
            role: "Batsman",
            nationality: "India",
            matches: 242n,
            runs: 7263n,
            wickets: 4n,
          },
          {
            id: 3n,
            name: "MS Dhoni",
            teamId: 2n,
            role: "Wicket-Keeper",
            nationality: "India",
            matches: 250n,
            runs: 5082n,
            wickets: 0n,
          },
          {
            id: 4n,
            name: "Jasprit Bumrah",
            teamId: 1n,
            role: "Bowler",
            nationality: "India",
            matches: 135n,
            runs: 56n,
            wickets: 170n,
          },
          {
            id: 5n,
            name: "KL Rahul",
            teamId: 5n,
            role: "Batsman",
            nationality: "India",
            matches: 132n,
            runs: 4163n,
            wickets: 0n,
          },
          {
            id: 6n,
            name: "Andre Russell",
            teamId: 4n,
            role: "All-Rounder",
            nationality: "West Indies",
            matches: 119n,
            runs: 2783n,
            wickets: 89n,
          },
          {
            id: 7n,
            name: "Rashid Khan",
            teamId: 5n,
            role: "Bowler",
            nationality: "Afghanistan",
            matches: 92n,
            runs: 450n,
            wickets: 112n,
          },
        ];

  return (
    <section
      id="players"
      className="py-20 px-4 bg-muted/20"
      data-ocid="players.section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="section-heading mb-0">Player Profiles</h2>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border bg-card hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Scroll left"
              data-ocid="players.pagination_prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border bg-card hover:bg-accent flex items-center justify-center transition-colors"
              aria-label="Scroll right"
              data-ocid="players.pagination_next"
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
            ? ["skel-1", "skel-2", "skel-3", "skel-4", "skel-5"].map((skId) => (
                <Skeleton
                  key={skId}
                  className="flex-shrink-0 w-52 h-56 rounded-2xl bg-muted"
                  data-ocid="players.loading_state"
                />
              ))
            : displayPlayers.map((player, i) => {
                const team = getTeam(teams, player.teamId);
                const teamColor = team?.colorHex || "#FF7A1A";
                return (
                  <motion.div
                    key={player.id.toString()}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="flex-shrink-0 w-52 bg-card border border-border rounded-2xl overflow-hidden hover:scale-105 transition-transform"
                    data-ocid={`players.item.${i + 1}`}
                  >
                    <div
                      className="h-24 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${teamColor}30, ${teamColor}10)`,
                      }}
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold font-display"
                        style={{
                          backgroundColor: `${teamColor}30`,
                          border: `2px solid ${teamColor}60`,
                          color: teamColor,
                        }}
                      >
                        {player.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="font-display font-extrabold text-sm text-foreground leading-tight truncate">
                        {player.name}
                      </div>
                      <div className="text-xs text-muted-foreground mb-1">
                        {player.role}
                      </div>
                      <div
                        className="text-xs font-bold mb-3 uppercase tracking-wide"
                        style={{ color: teamColor }}
                      >
                        {team?.shortCode || ""}
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-center">
                        {[
                          { label: "M", value: player.matches },
                          { label: "R", value: player.runs },
                          { label: "W", value: player.wickets },
                        ].map((stat) => (
                          <div
                            key={stat.label}
                            className="bg-muted/30 rounded-lg py-1.5"
                          >
                            <div className="text-[10px] text-muted-foreground uppercase">
                              {stat.label}
                            </div>
                            <div className="text-xs font-bold text-foreground">
                              {stat.value.toString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
