import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    id: bigint;
    name: string;
    role: string;
    runs: bigint;
    nationality: string;
    matches: bigint;
    wickets: bigint;
    teamId: bigint;
}
export interface Team {
    id: bigint;
    won: bigint;
    played: bigint;
    city: string;
    lost: bigint;
    name: string;
    colorHex: string;
    shortCode: string;
    points: bigint;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface CricketMatch {
    id: bigint;
    status: MatchStatus;
    result: string;
    venue: string;
    team1Id: bigint;
    team2Id: bigint;
    matchDate: bigint;
}
export interface Payment {
    id: bigint;
    status: PaymentStatus;
    userId: Principal;
    currency: string;
    timestamp: bigint;
    amount: bigint;
    purpose: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface LiveScore {
    overs: bigint;
    currentBatter: string;
    battingTeam: bigint;
    currentBowler: string;
    runs: bigint;
    bowlingTeam: bigint;
    matchId: bigint;
    wickets: bigint;
    targetRuns: bigint;
    runRate: number;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface MatchSession {
    id: bigint;
    status: MatchSessionStatus;
    sessionType: SessionType;
    matchId: bigint;
    wicketsFallen: bigint;
    runsScored: bigint;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface UserProfile {
    name: string;
    favoriteTeamId?: bigint;
}
export enum MatchSessionStatus {
    upcoming = "upcoming",
    complete = "complete",
    ongoing = "ongoing"
}
export enum MatchStatus {
    upcoming = "upcoming",
    live = "live",
    completed = "completed"
}
export enum PaymentStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum SessionType {
    middleOvers = "middleOvers",
    deathOvers = "deathOvers",
    powerplay = "powerplay"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createMatch(match: CricketMatch): Promise<bigint>;
    createPayment(payment: Payment): Promise<bigint>;
    createPlayer(player: Player): Promise<bigint>;
    createSession(session: MatchSession): Promise<bigint>;
    createTeam(team: Team): Promise<bigint>;
    deleteMatch(matchId: bigint): Promise<void>;
    deletePlayer(playerId: bigint): Promise<void>;
    deleteSession(sessionId: bigint): Promise<void>;
    deleteTeam(teamId: bigint): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLiveMatches(): Promise<Array<CricketMatch>>;
    getLiveScore(matchId: bigint): Promise<LiveScore | null>;
    getLiveScores(): Promise<Array<LiveScore>>;
    getMatch(matchId: bigint): Promise<CricketMatch | null>;
    getMatches(): Promise<Array<CricketMatch>>;
    getPayment(paymentId: bigint): Promise<Payment | null>;
    getPayments(): Promise<Array<Payment>>;
    getPlayer(playerId: bigint): Promise<Player | null>;
    getPlayers(): Promise<Array<Player>>;
    getPlayersByTeam(teamId: bigint): Promise<Array<Player>>;
    getSession(sessionId: bigint): Promise<MatchSession | null>;
    getSessions(): Promise<Array<MatchSession>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getTeam(teamId: bigint): Promise<Team | null>;
    getTeams(): Promise<Array<Team>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateLiveScore(liveScore: LiveScore): Promise<void>;
    updateMatch(matchId: bigint, match: CricketMatch): Promise<void>;
    updatePlayer(playerId: bigint, player: Player): Promise<void>;
    updateSession(sessionId: bigint, session: MatchSession): Promise<void>;
    updateTeam(teamId: bigint, team: Team): Promise<void>;
}
