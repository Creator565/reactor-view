This is a simple visulization tool for a simple made up model for a reactor which is meant to have simple to understand rules but offer emerging complexity and depth of search without utilizing a large amount of possible components.

## The model

This model follows very simple rules and has only 4 components:
- The heater, which produces 1 heat
- The cooler, which produces 10 cooling
- The heat multiplier
- The cold multiplier

These components follow these rules:
- Heater give a 1.1x multiplier to all orthogonally adjacent heaters(the ones directly touching it)
- Heat multipliers give a 1.25x multiplier to all adjacent heaters(diagonals included)
- Coolers cool down all orthogonally adjacent heaters
- Cold multipliers give a 1.25x multiplier to all adjacent coolers
- Each heater produces as much power as it's heat, up to it's cooling(so min(heat, cooling) power)
- Multipliers stack multiplicatively
- Walls(the outer borders of the grid) give 5 cooling to orthogonally adjacent heaters(so the ones in the corners get 15 free cooling)

These rules are meant to be simple in concept yet offer depth of analysis when looking for the best combination given an arbitrary shape, as such the all are simple multiplication on neighbours that aren't impacted by the order in which the bonuses are computed, all multipliers and base values remain constant to allow for quick math and it uses only 2 types of adjacency, these are some rules of thumb which all rules, current and future, should follow.

## The site

As of now the ui of the site is still very early in development, the controls so far are just the x,y and z buttons to move the viewed slice around, the r button to reset the view, the brush button which allows changing the type of the clicked cell(to change the current brush double click the brush button and to enter brush mode just click it) and clicking on a cell gives you relevant stats if present, both the brush and the stat popup only work if viewing a slice.

## Developing

To start the development server:

```sh
bun run dev

# or start the server and open the app in a new browser tab
bun run dev -- --open
```

## Building

To create a production version of your app:

```sh
bun run build
```

You can preview the production build with `bun run preview`.

