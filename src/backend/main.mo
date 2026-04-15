import MatchMixin "mixins/match-api";

actor {
  var runs : Nat = 0;
  var balls : Nat = 0;
  var overs : Nat = 0;
  var wickets : Nat = 0;

  include MatchMixin(
    { var v = runs },
    { var v = balls },
    { var v = overs },
    { var v = wickets }
  );
};
