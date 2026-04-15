# Design Brief

## Tone & Purpose
Dark sports-focused tool; energetic, actionable, zero distraction. Cricket pitch aesthetic with tactile, full-viewport interface optimized for mobile play.

## Palette
| Token | OKLCH | Semantic |
| --- | --- | --- |
| Primary | 0.42 0.15 150 | Cricket pitch emerald |
| Accent | 0.75 0.21 80 | Action gold; runs, CTAs |
| Background | 0.12 0 0 | Deep black |
| Foreground | 0.95 0 0 | Off-white text |
| Muted | 0.4 0.02 0 | Mid-grey secondary |
| Destructive | 0.65 0.2 25 | Wicket red |

## Typography
| Role | Font | Usage |
| --- | --- | --- |
| Display | GeneralSans | Large score numbers, headers |
| Body | DMSans | Labels, descriptions, UI text |
| Mono | JetBrainsMono | Counter stats, ball display |

## Elevation & Depth
Minimal z-depth: flat base (background), raised cards (card), modal overlays. Dark theme reduces shadow contrast; use subtle 1-2px borders for zone separation.

## Structural Zones
| Zone | Treatment | Component |
| --- | --- | --- |
| Header | Card bg, primary border-b | Score display (runs, overs.balls) |
| Middle | Background | Wickets counter (0-10) |
| Action | Card bg, grid layout | Run buttons (+1, +2, +3, +4, +6) + ball increment |
| Status | Muted text, mono font | Ball/over tracking, session info |

## Component Patterns
- **Score Display**: Large bold font (60px), high contrast, mono numerals
- **Tap Buttons**: 64×64px minimum (mobile), 8px radius, accent on action buttons, primary on utility buttons
- **Wickets Counter**: Visual representation (circles/dots), destruc tive for 10 wickets
- **Feedback**: Scale 95% on press, color shift, no bouncy animations

## Motion & Interaction
- Tap feedback: `active:scale-95` + `transition-smooth` (0.3s)
- Ball roll: 0-5 → 0 (over completion) with fade-in next over
- Wicket state: Destructive accent on 10th wicket reached

## Constraints
- Mobile-first portrait (320px+); no landscape variant
- Full viewport: 100vh layout, no scrolling during match
- High contrast for gloved finger interaction (AAA WCAG)
- Single match session only; no history/persistence design

## Signature Detail
Cricket pitch color (emerald green) as primary; gold accent mirrors ball energy and run scoring thrill. Minimal interface noise ensures focus stays on score action.
