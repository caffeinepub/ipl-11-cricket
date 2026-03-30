import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, TrendingUp, Wifi } from "lucide-react";
import { motion } from "motion/react";
import type { Team } from "../backend";
import { useGetLiveScores, useGetTeams } from "../hooks/useQueries";

function ScoreSkeleton() {
  return (
    <div
      className="bg-card rounded-2xl p-6 border border-border"
      data-ocid="live_scores.loading_state"
    >
      <div className="flex justify-between items-center mb-4">
        <Skeleton className="h-5 w-32 bg-muted" />
        <Skeleton className="h-5 w-20 bg-muted" />
      </div>
      <div className="flex justify-between items-center">
        <Skeleton className="h-16 w-36 bg-muted" />
        <Skeleton className="h-8 w-12 bg-muted" />
        <Skeleton className="h-16 w-36 bg-muted" />
      </div>
    </div>
  );
}

function getTeam(teams: Team[], id: bigint) {
  return teams.find((t) => t.id === id);
}

export default function LiveScoresSection() {
  const { data: scores, isLoading } = useGetLiveScores();
  const { data: teams = [] } = useGetTeams();

  return (
    <section
      id="live-scores"
      className="py-20 px-4"
      data-ocid="live_scores.section"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="section-heading mb-0">Live Scores</h2>
          <span className="flex items-center gap-1.5 ml-auto text-xs text-success bg-success/10 border border-success/30 px-3 py-1 rounded-full font-bold uppercase tracking-wide">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            Live
          </span>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            <ScoreSkeleton />
            <ScoreSkeleton />
          </div>
        ) : !scores || scores.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-muted-foreground"
            data-ocid="live_scores.empty_state"
          >
            <Wifi className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-xl font-bold uppercase">
              No Live Matches Right Now
            </p>
            <p className="text-sm mt-2">
              Check back when the next match starts!
            </p>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {scores.map((score, i) => {
              const batting = getTeam(teams, score.battingTeam);
              const bowling = getTeam(teams, score.bowlingTeam);
              return (
                <motion.div
                  key={score.matchId.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden"
                  data-ocid={`live_scores.item.${i + 1}`}
                >
                  <div className="bg-gradient-to-r from-primary/20 to-transparent px-6 py-3 flex items-center justify-between border-b border-border">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      Match #{score.matchId.toString()}
                    </span>
                    <Badge className="bg-success/20 text-success border-success/40 text-xs">
                      Live
                    </Badge>
                  </div>

                  <div className="p-6">
                    {/* Teams & Score */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-between mb-6">
                      {/* Batting Team */}
                      <div className="flex-1 text-center sm:text-left">
                        <div
                          className="text-3xl font-display font-extrabold mb-1"
                          style={{ color: batting?.colorHex || "#FF7A1A" }}
                        >
                          {batting?.shortCode || "BAT"}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {batting?.name || "Batting Team"}
                        </div>
                        <div className="text-4xl font-extrabold font-display text-foreground mt-2">
                          {score.runs.toString()}/{score.wickets.toString()}
                          <span className="text-base font-normal text-muted-foreground ml-2">
                            ({score.overs.toString()} ov)
                          </span>
                        </div>
                      </div>

                      {/* VS */}
                      <div className="text-2xl font-extrabold text-muted-foreground/40 uppercase">
                        vs
                      </div>

                      {/* Bowling Team */}
                      <div className="flex-1 text-center sm:text-right">
                        <div
                          className="text-3xl font-display font-extrabold mb-1"
                          style={{ color: bowling?.colorHex || "#4A90D9" }}
                        >
                          {bowling?.shortCode || "BWL"}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {bowling?.name || "Bowling Team"}
                        </div>
                        {score.targetRuns > 0n && (
                          <div className="text-lg font-bold text-muted-foreground mt-2">
                            Target:{" "}
                            <span className="text-primary">
                              {score.targetRuns.toString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-muted/50 rounded-xl p-3 text-center">
                        <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Batter
                        </div>
                        <div className="text-sm font-bold text-foreground truncate">
                          {score.currentBatter}
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-xl p-3 text-center">
                        <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          Bowler
                        </div>
                        <div className="text-sm font-bold text-foreground truncate">
                          {score.currentBowler}
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-xl p-3 text-center">
                        <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1 flex items-center justify-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Run Rate
                        </div>
                        <div className="text-sm font-bold text-primary">
                          {score.runRate.toFixed(2)}
                        </div>
                      </div>
                      {score.targetRuns > 0n && (
                        <div className="bg-muted/50 rounded-xl p-3 text-center">
                          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                            Required
                          </div>
                          <div className="text-sm font-bold text-warning">
                            {(score.targetRuns - score.runs).toString()} runs
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
