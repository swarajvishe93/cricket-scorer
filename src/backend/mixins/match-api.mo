import Runtime "mo:core/Runtime";
import Types "../types/match";

mixin (
  runsRef : { var v : Nat },
  ballsRef : { var v : Nat },
  oversRef : { var v : Nat },
  wicketsRef : { var v : Nat }
) {
  public func addRuns(n : Nat) : async () {
    Runtime.trap("not implemented");
  };

  public func bowlBall() : async () {
    Runtime.trap("not implemented");
  };

  public func addWicket() : async () {
    Runtime.trap("not implemented");
  };

  public func removeWicket() : async () {
    Runtime.trap("not implemented");
  };

  public func resetMatch() : async () {
    Runtime.trap("not implemented");
  };

  public query func getMatchState() : async Types.MatchState {
    Runtime.trap("not implemented");
  };
};
