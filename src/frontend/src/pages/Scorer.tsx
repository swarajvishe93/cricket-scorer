import { useMatchState } from "@/hooks/useMatchState";
import type { RunValue } from "@/types/match";
import { useState } from "react";

const RUN_BUTTONS: { value: RunValue; label: string }[] = [
  { value: 1, label: "+1" },
  { value: 2, label: "+2" },
  { value: 3, label: "+3" },
  { value: 4, label: "+4" },
  { value: 6, label: "+6" },
];

export default function Scorer() {
  const {
    state,
    oversDisplay,
    addRuns,
    bowlBall,
    addWicket,
    removeWicket,
    resetMatch,
    flashKey,
  } = useMatchState();

  const [showReset, setShowReset] = useState(false);
  const [scorePulse, setScorePulse] = useState(false);

  function handleAddRuns(n: RunValue) {
    addRuns(n);
    triggerScorePulse();
  }

  function handleBowlBall() {
    bowlBall();
    triggerScorePulse();
  }

  function handleAddWicket() {
    addWicket();
    triggerScorePulse();
  }

  function handleRemoveWicket() {
    removeWicket();
    triggerScorePulse();
  }

  function triggerScorePulse() {
    setScorePulse(true);
    setTimeout(() => setScorePulse(false), 180);
  }

  function handleResetConfirm() {
    resetMatch();
    setShowReset(false);
  }

  return (
    <div
      className="flex flex-col flex-1 min-h-svh select-none"
      data-ocid="scorer.page"
    >
      {/* ── SCORE HEADER ─────────────────────────────────── */}
      <header
        className="flex flex-col items-center justify-center gap-1 bg-card border-b border-border px-6 pt-8 pb-6"
        data-ocid="scorer.section"
        aria-label="Match score"
      >
        {/* Main score: runs/wickets */}
        <div
          key={flashKey}
          className={[
            "font-mono text-7xl font-bold leading-none tracking-tight transition-colors duration-150",
            scorePulse ? "text-accent" : "text-foreground",
          ].join(" ")}
          aria-live="polite"
          aria-label={`Score: ${state.runs} runs, ${state.wickets} wickets`}
          data-ocid="scorer.score_display"
        >
          <span className="text-foreground">{state.runs}</span>
          <span className="text-muted-foreground mx-1">/</span>
          <span className="text-accent">{state.wickets}</span>
        </div>

        {/* Overs */}
        <p
          className="font-mono text-2xl text-muted-foreground font-medium tracking-widest"
          aria-label={`Overs: ${oversDisplay}`}
          data-ocid="scorer.overs_display"
        >
          {oversDisplay} ov
        </p>
      </header>

      {/* ── BALL CONTROLS (middle zone) ─────────────────── */}
      <section
        className="flex flex-col gap-4 bg-background px-6 py-5 border-b border-border"
        aria-label="Ball and wicket controls"
        data-ocid="scorer.controls_section"
      >
        {/* Bowl button */}
        <button
          type="button"
          className="w-full h-16 rounded-xl font-display font-bold text-xl bg-primary text-primary-foreground
            active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring shadow-md"
          onClick={handleBowlBall}
          aria-label="Bowl a ball"
          data-ocid="scorer.bowl_button"
        >
          🏏 Bowl
        </button>

        {/* Wicket row */}
        <div className="flex items-center gap-3" aria-label="Wicket controls">
          <span className="font-body text-sm font-semibold text-muted-foreground uppercase tracking-widest flex-1">
            Wickets
          </span>
          <button
            type="button"
            className="w-16 h-16 rounded-xl bg-muted text-foreground font-mono text-2xl font-bold
              active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring disabled:opacity-40"
            onClick={handleRemoveWicket}
            disabled={state.wickets === 0}
            aria-label="Remove wicket"
            data-ocid="scorer.wicket_remove_button"
          >
            −
          </button>
          <span
            className="w-10 text-center font-mono text-2xl font-bold text-foreground tabular-nums"
            data-ocid="scorer.wicket_count"
          >
            {state.wickets}
          </span>
          <button
            type="button"
            className="w-16 h-16 rounded-xl bg-destructive text-destructive-foreground font-mono text-2xl font-bold
              active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring disabled:opacity-40"
            onClick={handleAddWicket}
            disabled={state.wickets === 10}
            aria-label="Add wicket"
            data-ocid="scorer.wicket_add_button"
          >
            +
          </button>
        </div>
      </section>

      {/* ── RUN BUTTONS (bottom zone) ────────────────────── */}
      <section
        className="flex flex-col flex-1 justify-end bg-muted/10 px-6 py-5 gap-4"
        aria-label="Run scoring buttons"
        data-ocid="scorer.runs_section"
      >
        <div className="grid grid-cols-5 gap-2">
          {RUN_BUTTONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className={[
                "h-[72px] rounded-xl font-display font-bold text-xl flex items-center justify-center",
                "active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-sm",
                value === 4 || value === 6
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-foreground border border-border",
              ].join(" ")}
              onClick={() => handleAddRuns(value)}
              aria-label={`Add ${value} run${value !== 1 ? "s" : ""}`}
              data-ocid={`scorer.run_button.${value}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Reset */}
        <button
          type="button"
          className="w-full h-12 rounded-xl border border-border text-muted-foreground font-body text-sm font-semibold
            active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring hover:border-destructive hover:text-destructive"
          onClick={() => setShowReset(true)}
          aria-label="Reset match"
          data-ocid="scorer.reset_open_modal_button"
        >
          Reset Match
        </button>
      </section>

      {/* ── RESET CONFIRMATION DIALOG ────────────────────── */}
      {showReset && (
        <dialog
          open
          aria-modal="true"
          aria-label="Confirm reset"
          className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm p-4 w-full max-w-none m-0 border-none"
          data-ocid="scorer.dialog"
          onClose={() => setShowReset(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowReset(false);
          }}
          onKeyUp={(e) => {
            if (e.key === "Escape") setShowReset(false);
          }}
        >
          <div
            className="w-full max-w-md bg-card rounded-2xl border border-border p-6 flex flex-col gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            onKeyUp={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-lg font-bold text-foreground text-center">
              Reset Match?
            </h2>
            <p className="font-body text-sm text-muted-foreground text-center">
              All runs, balls, overs and wickets will be cleared. This cannot be
              undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                className="flex-1 h-12 rounded-xl border border-border text-foreground font-body font-semibold text-sm
                  active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setShowReset(false)}
                data-ocid="scorer.cancel_button"
              >
                Cancel
              </button>
              <button
                type="button"
                className="flex-1 h-12 rounded-xl bg-destructive text-destructive-foreground font-body font-bold text-sm
                  active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={handleResetConfirm}
                data-ocid="scorer.confirm_button"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
