import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Target, Zap } from "lucide-react";
import { motion } from "motion/react";
import { MatchSessionStatus, SessionType } from "../backend";
import type { MatchSession } from "../backend";
import { useGetSessions } from "../hooks/useQueries";

const SESSION_META = {
  [SessionType.powerplay]: {
    label: "Powerplay",
    desc: "Overs 1-6",
    icon: Zap,
    color: "#FFD700",
  },
  [SessionType.middleOvers]: {
    label: "Middle Overs",
    desc: "Overs 7-15",
    icon: Target,
    color: "#4A90D9",
  },
  [SessionType.deathOvers]: {
    label: "Death Overs",
    desc: "Overs 16-20",
    icon: Flame,
    color: "#FF7A1A",
  },
};

function statusBadge(status: MatchSessionStatus) {
  if (status === MatchSessionStatus.complete) {
    return (
      <Badge className="bg-success/20 text-success border-success/40">
        Complete
      </Badge>
    );
  }
  if (status === MatchSessionStatus.ongoing) {
    return (
      <Badge className="bg-warning/20 text-warning border-warning/40">
        Ongoing
      </Badge>
    );
  }
  return (
    <Badge className="bg-muted/50 text-muted-foreground border-border">
      Upcoming
    </Badge>
  );
}

function bestSession(
  sessions: MatchSession[],
  type: SessionType,
): MatchSession | null {
  const filtered = sessions.filter((s) => s.sessionType === type);
  const ongoing = filtered.find((s) => s.status === MatchSessionStatus.ongoing);
  if (ongoing) return ongoing;
  const complete = filtered.filter(
    (s) => s.status === MatchSessionStatus.complete,
  );
  if (complete.length > 0) return complete[complete.length - 1];
  return filtered[0] ?? null;
}

export default function SessionsSection() {
  const { data: sessions = [], isLoading } = useGetSessions();

  return (
    <section
      id="sessions"
      className="py-20 px-4 bg-muted/20"
      data-ocid="sessions.section"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-primary rounded-full" />
          <h2 className="section-heading mb-0">Match Sessions</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {Object.entries(SESSION_META).map(([type, meta], i) => {
            const sessionType = type as SessionType;
            const session = bestSession(sessions, sessionType);
            const Icon = meta.icon;

            return (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
                data-ocid={`sessions.item.${i + 1}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${meta.color}20`,
                        border: `1px solid ${meta.color}40`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: meta.color }} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm uppercase tracking-wide text-foreground">
                        {meta.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {meta.desc}
                      </div>
                    </div>
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-5 w-16 bg-muted" />
                  ) : session ? (
                    statusBadge(session.status)
                  ) : (
                    <Badge className="bg-muted/50 text-muted-foreground border-border">
                      No Data
                    </Badge>
                  )}
                </div>

                {isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-24 bg-muted" />
                    <Skeleton className="h-4 w-32 bg-muted" />
                  </div>
                ) : session ? (
                  <div>
                    <div className="text-3xl font-display font-extrabold text-foreground">
                      {session.runsScored.toString()}
                      <span className="text-lg text-muted-foreground font-normal">
                        {" "}
                        runs
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {session.wicketsFallen.toString()} wickets fallen
                    </div>
                  </div>
                ) : (
                  <div className="text-muted-foreground text-sm">
                    No session data yet
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
