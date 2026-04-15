import Runtime "mo:core/Runtime";
import Types "../types/match";

module {
  public type MatchState = Types.MatchState;

  public func addRuns(runs : Nat, n : Nat) : Nat {
    Runtime.trap("not implemented");
  };

  public func bowlBall(balls : Nat, overs : Nat) : (Nat, Nat) {
    Runtime.trap("not implemented");
  };

  public func addWicket(wickets : Nat) : Nat {
    Runtime.trap("not implemented");
  };

  public func removeWicket(wickets : Nat) : Nat {
    Runtime.trap("not implemented");
  };

  public func reset() : MatchState {
    Runtime.trap("not implemented");
  };

  public func getState(runs : Nat, balls : Nat, overs : Nat, wickets : Nat) : MatchState {
    Runtime.trap("not implemented");
  };
};
