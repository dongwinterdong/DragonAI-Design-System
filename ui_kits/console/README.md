# DragonAI · Product UI Kit (Console)

A high-fidelity recreation of the DragonAI Agent **Console** — the customer-facing surface where enterprise customers manage and observe their deployed vertical agents.

> ⚠️ **No real product code or Figma was provided.** This UI kit is a *plausible* console derived from the brand brief (vertical AI / Agent platform for manufacturing, energy, finance) and the visual foundations in `../../colors_and_type.css`. Treat it as a directionally-correct mock until real product context lands. When you Import the actual codebase / Figma, regenerate this kit against it.

## Files
- `index.html` — interactive click-thru. Dashboard → Agent detail → Run logs.
- `Sidebar.jsx`, `TopBar.jsx`, `AgentCard.jsx`, `MetricTile.jsx`, `RunsTable.jsx`, `Composer.jsx`, `EmptyState.jsx`, `Drawer.jsx`

## Surfaces covered
1. **Dashboard** — fleet of running agents, KPI tiles, status table
2. **Agent detail** — single-agent overview, recent runs
3. **Run drawer** — inspect a single run (input, steps, output)
4. **New agent** wizard step (form-only)
