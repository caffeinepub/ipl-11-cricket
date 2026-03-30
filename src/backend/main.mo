import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Principal "mo:core/Principal";

actor {
  // Include authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
    favoriteTeamId : ?Nat;
  };

  // Data Types
  public type MatchStatus = {
    #upcoming;
    #live;
    #completed;
  };

  public type SessionType = {
    #powerplay;
    #middleOvers;
    #deathOvers;
  };

  public type MatchSessionStatus = {
    #upcoming;
    #ongoing;
    #complete;
  };

  public type PaymentStatus = {
    #pending;
    #completed;
    #failed;
  };

  public type Team = {
    id : Nat;
    name : Text;
    shortCode : Text;
    city : Text;
    colorHex : Text;
    played : Nat;
    won : Nat;
    lost : Nat;
    points : Nat;
  };

  public type Player = {
    id : Nat;
    name : Text;
    teamId : Nat;
    role : Text;
    nationality : Text;
    matches : Nat;
    runs : Nat;
    wickets : Nat;
  };

  public type CricketMatch = {
    id : Nat;
    team1Id : Nat;
    team2Id : Nat;
    venue : Text;
    matchDate : Int;
    status : MatchStatus;
    result : Text;
  };

  public type LiveScore = {
    matchId : Nat;
    battingTeam : Nat;
    bowlingTeam : Nat;
    runs : Nat;
    wickets : Nat;
    overs : Nat;
    runRate : Float;
    targetRuns : Nat;
    currentBatter : Text;
    currentBowler : Text;
  };

  public type MatchSession = {
    id : Nat;
    matchId : Nat;
    sessionType : SessionType;
    runsScored : Nat;
    wicketsFallen : Nat;
    status : MatchSessionStatus;
  };

  public type Payment = {
    id : Nat;
    userId : Principal;
    amount : Nat;
    currency : Text;
    purpose : Text;
    status : PaymentStatus;
    timestamp : Int;
  };

  // Setup Stripe configuration
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can set stripe configuration");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe must first be configured") };
      case (?config) { config };
    };
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  // Compare modules
  module Team {
    public func compare(team1 : Team, team2 : Team) : Order.Order {
      Nat.compare(team1.id, team2.id);
    };
  };

  module Player {
    public func compare(player1 : Player, player2 : Player) : Order.Order {
      Nat.compare(player1.id, player2.id);
    };
  };

  module CricketMatch {
    public func compare(match1 : CricketMatch, match2 : CricketMatch) : Order.Order {
      Nat.compare(match1.id, match2.id);
    };
  };

  module LiveScore {
    public func compare(liveScore1 : LiveScore, liveScore2 : LiveScore) : Order.Order {
      Nat.compare(liveScore1.matchId, liveScore2.matchId);
    };
  };

  module MatchSession {
    public func compare(session1 : MatchSession, session2 : MatchSession) : Order.Order {
      Nat.compare(session1.id, session2.id);
    };
  };

  module Payment {
    public func compare(payment1 : Payment, payment2 : Payment) : Order.Order {
      Nat.compare(payment1.id, payment2.id);
    };
  };

  // State
  var nextTeamId = 1;
  var nextPlayerId = 1;
  var nextMatchId = 1;
  var nextSessionId = 1;
  var nextPaymentId = 1;

  let teams = Map.empty<Nat, Team>();
  let players = Map.empty<Nat, Player>();
  let matches = Map.empty<Nat, CricketMatch>();
  let liveScores = Map.empty<Nat, LiveScore>();
  let sessions = Map.empty<Nat, MatchSession>();
  let payments = Map.empty<Nat, Payment>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Team CRUD
  public shared ({ caller }) func createTeam(team : Team) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create teams");
    };
    let teamId = nextTeamId;
    let newTeam : Team = { team with id = teamId };
    teams.add(teamId, newTeam);
    nextTeamId += 1;
    teamId;
  };

  public query func getTeam(teamId : Nat) : async ?Team {
    teams.get(teamId);
  };

  public query func getTeams() : async [Team] {
    teams.values().toArray().sort();
  };

  public shared ({ caller }) func updateTeam(teamId : Nat, team : Team) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update teams");
    };
    teams.add(teamId, { team with id = teamId });
  };

  public shared ({ caller }) func deleteTeam(teamId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete teams");
    };
    teams.remove(teamId);
  };

  // Player CRUD
  public shared ({ caller }) func createPlayer(player : Player) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create players");
    };
    let playerId = nextPlayerId;
    let newPlayer : Player = { player with id = playerId };
    players.add(playerId, newPlayer);
    nextPlayerId += 1;
    playerId;
  };

  public query func getPlayer(playerId : Nat) : async ?Player {
    players.get(playerId);
  };

  public query func getPlayers() : async [Player] {
    players.values().toArray().sort();
  };

  public query func getPlayersByTeam(teamId : Nat) : async [Player] {
    let filteredPlayers = players.values().toArray().filter(
      func(p) { p.teamId == teamId }
    );
    filteredPlayers.sort();
  };

  public shared ({ caller }) func updatePlayer(playerId : Nat, player : Player) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update players");
    };
    players.add(playerId, { player with id = playerId });
  };

  public shared ({ caller }) func deletePlayer(playerId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete players");
    };
    players.remove(playerId);
  };

  // Match CRUD
  public shared ({ caller }) func createMatch(match : CricketMatch) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create matches");
    };
    let matchId = nextMatchId;
    let newMatch : CricketMatch = { match with id = matchId };
    matches.add(matchId, newMatch);
    nextMatchId += 1;
    matchId;
  };

  public query func getMatch(matchId : Nat) : async ?CricketMatch {
    matches.get(matchId);
  };

  public query func getMatches() : async [CricketMatch] {
    matches.values().toArray().sort();
  };

  public query func getLiveMatches() : async [CricketMatch] {
    let filteredMatches = matches.values().toArray().filter(
      func(m) { m.status == #live }
    );
    filteredMatches.sort();
  };

  public shared ({ caller }) func updateMatch(matchId : Nat, match : CricketMatch) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update matches");
    };
    matches.add(matchId, { match with id = matchId });
  };

  public shared ({ caller }) func deleteMatch(matchId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete matches");
    };
    matches.remove(matchId);
  };

  // LiveScore CRUD
  public shared ({ caller }) func updateLiveScore(liveScore : LiveScore) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update live scores");
    };
    liveScores.add(liveScore.matchId, liveScore);
  };

  public query func getLiveScore(matchId : Nat) : async ?LiveScore {
    liveScores.get(matchId);
  };

  public query func getLiveScores() : async [LiveScore] {
    liveScores.values().toArray().sort();
  };

  // Sessions CRUD
  public shared ({ caller }) func createSession(session : MatchSession) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create sessions");
    };
    let sessionId = nextSessionId;
    let newSession : MatchSession = { session with id = sessionId };
    sessions.add(sessionId, newSession);
    nextSessionId += 1;
    sessionId;
  };

  public query func getSession(sessionId : Nat) : async ?MatchSession {
    sessions.get(sessionId);
  };

  public query func getSessions() : async [MatchSession] {
    sessions.values().toArray().sort();
  };

  public shared ({ caller }) func updateSession(sessionId : Nat, session : MatchSession) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update sessions");
    };
    sessions.add(sessionId, { session with id = sessionId });
  };

  public shared ({ caller }) func deleteSession(sessionId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete sessions");
    };
    sessions.remove(sessionId);
  };

  // Payments CRUD
  public shared ({ caller }) func createPayment(payment : Payment) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create payments");
    };
    let paymentId = nextPaymentId;
    let newPayment : Payment = {
      payment with
      id = paymentId;
      userId = caller;
      timestamp = Time.now();
    };
    payments.add(paymentId, newPayment);
    nextPaymentId += 1;
    paymentId;
  };

  public query ({ caller }) func getPayment(paymentId : Nat) : async ?Payment {
    switch (payments.get(paymentId)) {
      case null { null };
      case (?payment) {
        // Only the payment owner or admins can view payment details
        if (payment.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own payments");
        };
        ?payment;
      };
    };
  };

  public query ({ caller }) func getPayments() : async [Payment] {
    if (AccessControl.isAdmin(accessControlState, caller)) {
      // Admins can see all payments
      payments.values().toArray().sort();
    } else if (AccessControl.hasPermission(accessControlState, caller, #user)) {
      // Users can only see their own payments
      let userPayments = payments.values().toArray().filter(
        func(p) { p.userId == caller }
      );
      userPayments.sort();
    } else {
      Runtime.trap("Unauthorized: Only users can view payments");
    };
  };
};
