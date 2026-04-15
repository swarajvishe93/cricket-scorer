import { r as reactExports, j as jsxRuntimeExports } from "./index-BcR4Qd6x.js";
const INITIAL_STATE = {
  runs: 0,
  balls: 0,
  overs: 0,
  wickets: 0
};
function useMatchState() {
  const [state, setState] = reactExports.useState(INITIAL_STATE);
  const [flashKey, setFlashKey] = reactExports.useState(0);
  const flash = reactExports.useCallback(() => {
    setFlashKey((k) => k + 1);
  }, []);
  const addRuns = reactExports.useCallback(
    (n) => {
      setState((prev) => ({ ...prev, runs: prev.runs + n }));
      flash();
    },
    [flash]
  );
  const bowlBall = reactExports.useCallback(() => {
    setState((prev) => {
      const nextBalls = prev.balls + 1;
      if (nextBalls >= 6) {
        return { ...prev, balls: 0, overs: prev.overs + 1 };
      }
      return { ...prev, balls: nextBalls };
    });
    flash();
  }, [flash]);
  const addWicket = reactExports.useCallback(() => {
    setState((prev) => ({
      ...prev,
      wickets: Math.min(10, prev.wickets + 1)
    }));
    flash();
  }, [flash]);
  const removeWicket = reactExports.useCallback(() => {
    setState((prev) => ({
      ...prev,
      wickets: Math.max(0, prev.wickets - 1)
    }));
    flash();
  }, [flash]);
  const resetMatch = reactExports.useCallback(() => {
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
    flashKey
  };
}
const RUN_BUTTONS = [
  { value: 1, label: "+1" },
  { value: 2, label: "+2" },
  { value: 3, label: "+3" },
  { value: 4, label: "+4" },
  { value: 6, label: "+6" }
];
function Scorer() {
  const {
    state,
    oversDisplay,
    addRuns,
    bowlBall,
    addWicket,
    removeWicket,
    resetMatch,
    flashKey
  } = useMatchState();
  const [showReset, setShowReset] = reactExports.useState(false);
  const [scorePulse, setScorePulse] = reactExports.useState(false);
  function handleAddRuns(n) {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col flex-1 min-h-svh select-none",
      "data-ocid": "scorer.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "header",
          {
            className: "flex flex-col items-center justify-center gap-1 bg-card border-b border-border px-6 pt-8 pb-6",
            "data-ocid": "scorer.section",
            "aria-label": "Match score",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: [
                    "font-mono text-7xl font-bold leading-none tracking-tight transition-colors duration-150",
                    scorePulse ? "text-accent" : "text-foreground"
                  ].join(" "),
                  "aria-live": "polite",
                  "aria-label": `Score: ${state.runs} runs, ${state.wickets} wickets`,
                  "data-ocid": "scorer.score_display",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: state.runs }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground mx-1", children: "/" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: state.wickets })
                  ]
                },
                flashKey
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "font-mono text-2xl text-muted-foreground font-medium tracking-widest",
                  "aria-label": `Overs: ${oversDisplay}`,
                  "data-ocid": "scorer.overs_display",
                  children: [
                    oversDisplay,
                    " ov"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "flex flex-col gap-4 bg-background px-6 py-5 border-b border-border",
            "aria-label": "Ball and wicket controls",
            "data-ocid": "scorer.controls_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "w-full h-16 rounded-xl font-display font-bold text-xl bg-primary text-primary-foreground\n            active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2\n            focus-visible:ring-ring shadow-md",
                  onClick: handleBowlBall,
                  "aria-label": "Bowl a ball",
                  "data-ocid": "scorer.bowl_button",
                  children: "🏏 Bowl"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", "aria-label": "Wicket controls", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm font-semibold text-muted-foreground uppercase tracking-widest flex-1", children: "Wickets" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "w-16 h-16 rounded-xl bg-muted text-foreground font-mono text-2xl font-bold\n              active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2\n              focus-visible:ring-ring disabled:opacity-40",
                    onClick: handleRemoveWicket,
                    disabled: state.wickets === 0,
                    "aria-label": "Remove wicket",
                    "data-ocid": "scorer.wicket_remove_button",
                    children: "−"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-10 text-center font-mono text-2xl font-bold text-foreground tabular-nums",
                    "data-ocid": "scorer.wicket_count",
                    children: state.wickets
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "w-16 h-16 rounded-xl bg-destructive text-destructive-foreground font-mono text-2xl font-bold\n              active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2\n              focus-visible:ring-ring disabled:opacity-40",
                    onClick: handleAddWicket,
                    disabled: state.wickets === 10,
                    "aria-label": "Add wicket",
                    "data-ocid": "scorer.wicket_add_button",
                    children: "+"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "flex flex-col flex-1 justify-end bg-muted/10 px-6 py-5 gap-4",
            "aria-label": "Run scoring buttons",
            "data-ocid": "scorer.runs_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-5 gap-2", children: RUN_BUTTONS.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: [
                    "h-[72px] rounded-xl font-display font-bold text-xl flex items-center justify-center",
                    "active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-sm",
                    value === 4 || value === 6 ? "bg-accent text-accent-foreground" : "bg-card text-foreground border border-border"
                  ].join(" "),
                  onClick: () => handleAddRuns(value),
                  "aria-label": `Add ${value} run${value !== 1 ? "s" : ""}`,
                  "data-ocid": `scorer.run_button.${value}`,
                  children: label
                },
                value
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "w-full h-12 rounded-xl border border-border text-muted-foreground font-body text-sm font-semibold\n            active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2\n            focus-visible:ring-ring hover:border-destructive hover:text-destructive",
                  onClick: () => setShowReset(true),
                  "aria-label": "Reset match",
                  "data-ocid": "scorer.reset_open_modal_button",
                  children: "Reset Match"
                }
              )
            ]
          }
        ),
        showReset && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "dialog",
          {
            open: true,
            "aria-modal": "true",
            "aria-label": "Confirm reset",
            className: "fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm p-4 w-full max-w-none m-0 border-none",
            "data-ocid": "scorer.dialog",
            onClose: () => setShowReset(false),
            onClick: (e) => {
              if (e.target === e.currentTarget) setShowReset(false);
            },
            onKeyUp: (e) => {
              if (e.key === "Escape") setShowReset(false);
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "w-full max-w-md bg-card rounded-2xl border border-border p-6 flex flex-col gap-4 shadow-xl",
                onClick: (e) => e.stopPropagation(),
                onKeyUp: (e) => e.stopPropagation(),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground text-center", children: "Reset Match?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground text-center", children: "All runs, balls, overs and wickets will be cleared. This cannot be undone." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "flex-1 h-12 rounded-xl border border-border text-foreground font-body font-semibold text-sm\n                  active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        onClick: () => setShowReset(false),
                        "data-ocid": "scorer.cancel_button",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "flex-1 h-12 rounded-xl bg-destructive text-destructive-foreground font-body font-bold text-sm\n                  active:scale-95 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        onClick: handleResetConfirm,
                        "data-ocid": "scorer.confirm_button",
                        children: "Yes, Reset"
                      }
                    )
                  ] })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
export {
  Scorer as default
};
