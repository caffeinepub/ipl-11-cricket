import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Activity,
  CalendarPlus,
  CreditCard,
  Loader2,
  Settings,
  Shield,
  UserPlus,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { MatchStatus } from "../backend";
import type { CricketMatch, LiveScore, Player, Team } from "../backend";
import {
  useCreateMatch,
  useCreatePlayer,
  useCreateTeam,
  useGetMatches,
  useGetTeams,
  useSetStripeConfiguration,
  useUpdateLiveScore,
} from "../hooks/useQueries";

export default function AdminPanel() {
  const createTeam = useCreateTeam();
  const createPlayer = useCreatePlayer();
  const createMatch = useCreateMatch();
  const updateScore = useUpdateLiveScore();
  const setStripe = useSetStripeConfiguration();
  const { data: matches = [] } = useGetMatches();
  const { data: teams = [] } = useGetTeams();

  const [team, setTeam] = useState({
    name: "",
    shortCode: "",
    city: "",
    colorHex: "#FF7A1A",
  });
  const [player, setPlayer] = useState({
    name: "",
    role: "",
    nationality: "",
    teamId: "",
  });
  const [match, setMatch] = useState({ team1Id: "", team2Id: "", venue: "" });
  const [score, setScore] = useState({
    matchId: "",
    runs: "",
    wickets: "",
    overs: "",
    batter: "",
    bowler: "",
    runRate: "",
    targetRuns: "",
    battingTeamId: "",
    bowlingTeamId: "",
  });
  const [stripeKey, setStripeKey] = useState("");
  const [stripeCountries, setStripeCountries] = useState("US,IN,GB");

  const handleCreateTeam = async () => {
    if (!team.name || !team.shortCode) {
      toast.error("Fill all required fields");
      return;
    }
    try {
      const t: Team = {
        id: 0n,
        name: team.name,
        shortCode: team.shortCode,
        city: team.city,
        colorHex: team.colorHex,
        played: 0n,
        won: 0n,
        lost: 0n,
        points: 0n,
      };
      await createTeam.mutateAsync(t);
      toast.success("Team created!");
      setTeam({ name: "", shortCode: "", city: "", colorHex: "#FF7A1A" });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleCreatePlayer = async () => {
    if (!player.name || !player.teamId) {
      toast.error("Fill all required fields");
      return;
    }
    try {
      const p: Player = {
        id: 0n,
        name: player.name,
        role: player.role,
        nationality: player.nationality,
        teamId: BigInt(player.teamId),
        matches: 0n,
        runs: 0n,
        wickets: 0n,
      };
      await createPlayer.mutateAsync(p);
      toast.success("Player created!");
      setPlayer({ name: "", role: "", nationality: "", teamId: "" });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleCreateMatch = async () => {
    if (!match.team1Id || !match.team2Id || !match.venue) {
      toast.error("Fill all required fields");
      return;
    }
    try {
      const m: CricketMatch = {
        id: 0n,
        team1Id: BigInt(match.team1Id),
        team2Id: BigInt(match.team2Id),
        venue: match.venue,
        status: MatchStatus.upcoming,
        result: "",
        matchDate: BigInt(Date.now()),
      };
      await createMatch.mutateAsync(m);
      toast.success("Match created!");
      setMatch({ team1Id: "", team2Id: "", venue: "" });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleUpdateScore = async () => {
    if (!score.matchId) {
      toast.error("Select a match");
      return;
    }
    try {
      const s: LiveScore = {
        matchId: BigInt(score.matchId),
        runs: BigInt(score.runs || 0),
        wickets: BigInt(score.wickets || 0),
        overs: BigInt(score.overs || 0),
        runRate: Number.parseFloat(score.runRate || "0"),
        targetRuns: BigInt(score.targetRuns || 0),
        currentBatter: score.batter,
        currentBowler: score.bowler,
        battingTeam: BigInt(score.battingTeamId || 0),
        bowlingTeam: BigInt(score.bowlingTeamId || 0),
      };
      await updateScore.mutateAsync(s);
      toast.success("Live score updated!");
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleSetStripe = async () => {
    if (!stripeKey) {
      toast.error("Enter Stripe secret key");
      return;
    }
    try {
      const countries = stripeCountries
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      await setStripe.mutateAsync({
        secretKey: stripeKey,
        allowedCountries: countries,
      });
      toast.success("Stripe configured!");
      setStripeKey("");
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <section
      id="admin"
      className="py-20 px-4 bg-muted/20"
      data-ocid="admin.section"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-destructive rounded-full" />
          <h2 className="section-heading mb-0 text-destructive">Admin Panel</h2>
          <Settings className="w-5 h-5 text-muted-foreground" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-destructive/20 rounded-2xl p-6"
        >
          <Tabs defaultValue="team" data-ocid="admin.tab">
            <TabsList className="mb-6 bg-muted/50 grid grid-cols-2 sm:grid-cols-5 gap-1">
              <TabsTrigger
                value="team"
                className="flex items-center gap-1.5 text-xs"
                data-ocid="admin.tab"
              >
                <Shield className="w-3.5 h-3.5" />
                Team
              </TabsTrigger>
              <TabsTrigger
                value="player"
                className="flex items-center gap-1.5 text-xs"
                data-ocid="admin.tab"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Player
              </TabsTrigger>
              <TabsTrigger
                value="match"
                className="flex items-center gap-1.5 text-xs"
                data-ocid="admin.tab"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                Match
              </TabsTrigger>
              <TabsTrigger
                value="score"
                className="flex items-center gap-1.5 text-xs"
                data-ocid="admin.tab"
              >
                <Activity className="w-3.5 h-3.5" />
                Score
              </TabsTrigger>
              <TabsTrigger
                value="stripe"
                className="flex items-center gap-1.5 text-xs"
                data-ocid="admin.tab"
              >
                <CreditCard className="w-3.5 h-3.5" />
                Stripe
              </TabsTrigger>
            </TabsList>

            <TabsContent value="team">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Team Name *
                  </Label>
                  <Input
                    value={team.name}
                    onChange={(e) => setTeam({ ...team, name: e.target.value })}
                    placeholder="Mumbai Indians"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Short Code *
                  </Label>
                  <Input
                    value={team.shortCode}
                    onChange={(e) =>
                      setTeam({ ...team, shortCode: e.target.value })
                    }
                    placeholder="MI"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    City
                  </Label>
                  <Input
                    value={team.city}
                    onChange={(e) => setTeam({ ...team, city: e.target.value })}
                    placeholder="Mumbai"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Color
                  </Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      type="color"
                      value={team.colorHex}
                      onChange={(e) =>
                        setTeam({ ...team, colorHex: e.target.value })
                      }
                      className="w-12 h-10 bg-muted/30 p-1"
                    />
                    <Input
                      value={team.colorHex}
                      onChange={(e) =>
                        setTeam({ ...team, colorHex: e.target.value })
                      }
                      placeholder="#FF7A1A"
                      className="bg-muted/30"
                      data-ocid="admin.input"
                    />
                  </div>
                </div>
              </div>
              <Button
                onClick={handleCreateTeam}
                disabled={createTeam.isPending}
                className="mt-4 bg-primary font-bold uppercase"
                data-ocid="admin.submit_button"
              >
                {createTeam.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Create Team
              </Button>
            </TabsContent>

            <TabsContent value="player">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Player Name *
                  </Label>
                  <Input
                    value={player.name}
                    onChange={(e) =>
                      setPlayer({ ...player, name: e.target.value })
                    }
                    placeholder="Rohit Sharma"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Team *
                  </Label>
                  <Select
                    value={player.teamId}
                    onValueChange={(v) => setPlayer({ ...player, teamId: v })}
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem
                          key={t.id.toString()}
                          value={t.id.toString()}
                        >
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Role
                  </Label>
                  <Input
                    value={player.role}
                    onChange={(e) =>
                      setPlayer({ ...player, role: e.target.value })
                    }
                    placeholder="Batsman"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Nationality
                  </Label>
                  <Input
                    value={player.nationality}
                    onChange={(e) =>
                      setPlayer({ ...player, nationality: e.target.value })
                    }
                    placeholder="India"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
              </div>
              <Button
                onClick={handleCreatePlayer}
                disabled={createPlayer.isPending}
                className="mt-4 bg-primary font-bold uppercase"
                data-ocid="admin.submit_button"
              >
                {createPlayer.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Create Player
              </Button>
            </TabsContent>

            <TabsContent value="match">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Team 1 *
                  </Label>
                  <Select
                    value={match.team1Id}
                    onValueChange={(v) => setMatch({ ...match, team1Id: v })}
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Select team 1" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem
                          key={t.id.toString()}
                          value={t.id.toString()}
                        >
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Team 2 *
                  </Label>
                  <Select
                    value={match.team2Id}
                    onValueChange={(v) => setMatch({ ...match, team2Id: v })}
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Select team 2" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem
                          key={t.id.toString()}
                          value={t.id.toString()}
                        >
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Venue *
                  </Label>
                  <Input
                    value={match.venue}
                    onChange={(e) =>
                      setMatch({ ...match, venue: e.target.value })
                    }
                    placeholder="Wankhede Stadium, Mumbai"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
              </div>
              <Button
                onClick={handleCreateMatch}
                disabled={createMatch.isPending}
                className="mt-4 bg-primary font-bold uppercase"
                data-ocid="admin.submit_button"
              >
                {createMatch.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Create Match
              </Button>
            </TabsContent>

            <TabsContent value="score">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Match *
                  </Label>
                  <Select
                    value={score.matchId}
                    onValueChange={(v) => setScore({ ...score, matchId: v })}
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Select match" />
                    </SelectTrigger>
                    <SelectContent>
                      {matches.map((m) => (
                        <SelectItem
                          key={m.id.toString()}
                          value={m.id.toString()}
                        >
                          Match #{m.id.toString()} - {m.venue}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Batting Team
                  </Label>
                  <Select
                    value={score.battingTeamId}
                    onValueChange={(v) =>
                      setScore({ ...score, battingTeamId: v })
                    }
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Batting team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem
                          key={t.id.toString()}
                          value={t.id.toString()}
                        >
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Bowling Team
                  </Label>
                  <Select
                    value={score.bowlingTeamId}
                    onValueChange={(v) =>
                      setScore({ ...score, bowlingTeamId: v })
                    }
                  >
                    <SelectTrigger
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.select"
                    >
                      <SelectValue placeholder="Bowling team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem
                          key={t.id.toString()}
                          value={t.id.toString()}
                        >
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {(
                  ["runs", "wickets", "overs", "runRate", "targetRuns"] as const
                ).map((k) => (
                  <div key={k}>
                    <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                      {k}
                    </Label>
                    <Input
                      type={k === "runRate" ? "number" : "text"}
                      value={score[k]}
                      onChange={(e) =>
                        setScore({ ...score, [k]: e.target.value })
                      }
                      placeholder={k}
                      className="mt-1 bg-muted/30"
                      data-ocid="admin.input"
                    />
                  </div>
                ))}
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Current Batter
                  </Label>
                  <Input
                    value={score.batter}
                    onChange={(e) =>
                      setScore({ ...score, batter: e.target.value })
                    }
                    placeholder="Player name"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Current Bowler
                  </Label>
                  <Input
                    value={score.bowler}
                    onChange={(e) =>
                      setScore({ ...score, bowler: e.target.value })
                    }
                    placeholder="Player name"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
              </div>
              <Button
                onClick={handleUpdateScore}
                disabled={updateScore.isPending}
                className="mt-4 bg-primary font-bold uppercase"
                data-ocid="admin.submit_button"
              >
                {updateScore.isPending && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                Update Live Score
              </Button>
            </TabsContent>

            <TabsContent value="stripe">
              <div className="space-y-4">
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Stripe Secret Key *
                  </Label>
                  <Input
                    type="password"
                    value={stripeKey}
                    onChange={(e) => setStripeKey(e.target.value)}
                    placeholder="sk_live_..."
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                    Allowed Countries (comma-separated)
                  </Label>
                  <Input
                    value={stripeCountries}
                    onChange={(e) => setStripeCountries(e.target.value)}
                    placeholder="US,IN,GB"
                    className="mt-1 bg-muted/30"
                    data-ocid="admin.input"
                  />
                </div>
                <Button
                  onClick={handleSetStripe}
                  disabled={setStripe.isPending}
                  className="bg-primary font-bold uppercase"
                  data-ocid="admin.submit_button"
                >
                  {setStripe.isPending && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  Save Stripe Config
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
