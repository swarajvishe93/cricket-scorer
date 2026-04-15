import type { MatchState, RunValue } from "@/types/match";
import { useCallback, useState } from "react";

const INITIAL_STATE: MatchState = {
  runs: 0,
  balls: 0,
  overs: 0,
  wickets: 0,
};

export interface UseMatchStateReturn {
  state: MatchState;
  oversDisplay: string;
  addRuns: (n: RunValue) => void;
  bowlBall: () => void;
  addWicket: () => void;
  removeWicket: () => void;
  resetMatch: () => void;
  flashKey: number;
}

export function useMatchState(): UseMatchStateReturn {
  const [state, setState] = useState<MatchState>(INITIAL_STATE);
  const [flashKey, setFlashKey] = useState(0);

  const flash = useCallback(() => {
    setFlashKey((k) => k + 1);
  }, []);

  const addRuns = useCallback(
    (n: RunValue) => {
      setState((prev) => ({ ...prev, runs: prev.runs + n }));
      flash();
    },
    [flash],
  );

  const bowlBall = useCallback(() => {
    setState((prev) => {
      const nextBalls = prev.balls + 1;
      if (nextBalls >= 6) {
        return { ...prev, balls: 0, overs: prev.overs + 1 };
      }
      return { ...prev, balls: nextBalls };
    });
    flash();
  }, [flash]);

  const addWicket = useCallback(() => {
    setState((prev) => ({
      ...prev,
      wickets: Math.min(10, prev.wickets + 1),
    }));
    flash();
  }, [flash]);

  const removeWicket = useCallback(() => {
    setState((prev) => ({
      ...prev,
      wickets: Math.max(0, prev.wickets - 1),
    }));
    flash();
  }, [flash]);

  const resetMatch = useCallback(() => {
    setState(INITIAL_STATE);
    setFlashKey(0);
  }, []);

  const oversDisplay = `${state.overs}.${state.balls}`;

  return {
    state,
    oversDisplay,
    addRuns,
    bowlBall,
    addWicket,
    removeWicket,
    resetMatch,
    flashKey,
  };
}
