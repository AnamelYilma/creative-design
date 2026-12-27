# Anti-slop

These patterns make a page look AI-made. Each one stays out unless the user asks for it by name or it is already part of the real brand.

## Replace, do not only delete

| About to write | Write instead |
|---|---|
| Text left, product card right | A structure chosen from `inspiration.md` |
| Hero, logos, three cards, 1-2-3 steps, testimonials, pricing, final banner | Only the sections this product needs, in the order a visitor asks questions |
| Three or more equal cards with icons in colored squares | Open rows, one large real example, or a table |
| Gradient, gradient text, mesh, aurora, glowing blur | Solid color, scale, and a real image |
| Glass cards | One opaque surface step and a hairline |
| Pill, badge, or small uppercase label above a heading | Nothing. The heading stands alone |
| Pale tinted box around a name, tag or icon | Plain text or a plain icon |
| Fake status such as "All systems operational" | A real live status as plain text, or nothing |
| Thick colored stripe on the left of a box | A bold title on a plain surface |
| Card inside a card | One surface, with spacing for the groups |
| Default Tailwind palette (`blue-500`, `gray-100`) | The project's tokens |
| Raw hex inside a component | A token |
| Sparkles, shield-check, wand, robot, brain, rocket | A literal icon from the domain, or none |
| Emoji as an icon | An icon from the project's set, or none |
| `hover:scale-105`, `transition-all`, bounce | A 150ms color, opacity or small transform change |
| "Seamless", "empower", "supercharge", "unlock the power of" | What it does, in plain words |
| Invented numbers, quotes, customers or logos | Real ones, or leave the section out |
| `href="#"`, a dead button, a download that does not exist | A working link, or no control |

## The newer defaults

Avoiding the old clichés led to new ones. Treat these as slop too when nothing about the product asks for them:

- Cream background, large serif headline, terracotta accent.
- Near-black page with one acid green or orange accent.
- Everything in monospace with `[01]` numbering and thin grid lines.
- Newspaper layout with hairlines everywhere and no reason to be a newspaper.
- One huge headline alone on a flat color, with half the screen blank.
- A strong hero, then a plain list and a plain form with none of its idea.
- One word of the headline in italic serif.
- A row of small meta labels around the hero: location, year, version, status.

The question is always the same: does this come from the product's World, or from habit?

## What a scanner cannot see

Check by eye and name where each one is:

- The page still fits when you swap in a competitor's name.
- Everything is emphasized, so nothing leads.
- It is empty instead of minimal: a lot of space and nothing worth looking at.
- Neighboring sections repeat the same composition.
- The same large hero card appears on every page.
- Text walls inside cards, or tiny gray text on gray.
- Rows with uneven heights, gaps or icon columns.
- Mixed number formats, or figures that jump in width.
- Two charts of the same size competing.
- A hero visual that is an empty box or a generic picture.
- A color class that does not exist in the theme, which renders as transparent.
- Missing loading, empty or error states.

When you clean a flow, check all of its pages, tabs, dialogs and sub-views, not only the visible one. Before fixing a reported line, confirm that the code is actually used.
