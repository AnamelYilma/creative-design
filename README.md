# Creative Design

A design skill for AI coding agents. It helps an AI make websites and apps that look original instead of AI-generated: clean, minimal, and still impressive.

Most "anti-slop" rules only tell the AI what to avoid. The result is clean, but every page looks the same. This skill also makes the AI find real inspiration and come up with its own idea.

## Why I made it

I am Anamel Yilma. I kept getting the same AI-looking pages, so I put a lot of work into my own rules: what to ban, what to do instead, and how to push an AI toward a real idea. This skill combines two of my design skills into one, with strict AI-slop rules and strong design guidance together.

## What it does

1. **Understands** the product, its users and its real brand.
2. **Researches** 6 to 10 real websites, including some from outside your category.
3. **Rejects its first ideas,** because every AI has the same ones.
4. **Shows you three different directions** and waits for your choice.
5. **Builds** one strong idea through every section, with few words and a lot worth seeing.
6. **Checks** the result with a scanner, a contrast check and screenshots.

## Example

[![A playable piano with the crooked headline "I tune pianos"](examples/piano-tuner/preview.png)](examples/piano-tuner)

A page for a made-up piano tuner. The page is a piano with three sour notes, and the visitor finds and tunes them. The year is drawn as strings, and the booking calendar is a keyboard. To try it, download the repository and open `examples/piano-tuner/index.html`.

## Install

With the [skills](https://github.com/vercel-labs/skills) installer, which supports many agents:

```bash
npx skills add AnamelYilma/creative-design
```

Or by hand for Claude Code:

```bash
git clone https://github.com/AnamelYilma/creative-design ~/.claude/skills/creative-design
```

**Any other AI:** give it this link and say "Read SKILL.md and follow it":

```
https://raw.githubusercontent.com/AnamelYilma/creative-design/main/SKILL.md
```

## Use

Ask in normal words:

- "Use creative-design to make a landing page for my bakery."
- "This page looks AI-made. Redesign it with creative-design."
- "Review this dashboard with creative-design. Do not change anything yet."

## What is inside

| File | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | The steps the AI follows |
| [references/inspiration.md](references/inspiration.md) | Where to look, how to get an original idea, 12 page structures |
| [references/craft.md](references/craft.md) | Spacing, type, color, copy, states, motion |
| [references/anti-slop.md](references/anti-slop.md) | What looks AI-made and what to do instead |
| [references/visuals.md](references/visuals.md) | Images and illustrations |
| [assets/tokens.css](assets/tokens.css) | Starter colors with checked contrast, light and dark |
| [scripts/](scripts) | The scanner, contrast check and screenshot tool |

## Scripts

They need Node 18 or newer. The screenshot tool also needs `playwright` in your project.

```bash
node scripts/design-scan.mjs src/Page.tsx
node scripts/contrast-check.mjs assets/tokens.css
node scripts/shots.mjs http://localhost:3000
node --test scripts/*.test.mjs
```

The scanner finds patterns in code. It cannot tell you whether a design is good, so look at the screenshots too.

## Credits and license

Made by [Anamel Yilma](https://github.com/AnamelYilma). MIT license.

Inspired by [impeccable](https://github.com/pbakaus/impeccable) and [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

Parts of the craft and visuals guides, and the Direction format, are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They were rewritten and modified.
