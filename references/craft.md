# Craft

Finish each pass across the whole screen before the next one.

## 1. Structure

- One screen has one main job and one primary action. It wins at first glance through size, position and color.
- Marketing pages: a hero, about three content sections, a footer. Add a section only when it says something new.
- Apps: the shell fills `100dvh`, with a sidebar of 240 to 280px and fluid content. Do not squeeze an app into a narrow centered column.
- The main action is reachable without scrolling on a phone and on a short laptop.
- Do not repeat a control in the bottom bar when the header already shows it.
- Every list item opens the real thing in one click.

## 2. Spacing

- Use a 4px grid: 4, 8, 12, 16, 24, 32, 48, 64, 96. A 2px nudge inside a small control is fine.
- Space inside a group is smaller than space between groups. Let distance do the grouping before you reach for a border or a box.
- Same thing, same size. Rows in one list share a height and gap. Icons, labels and figures line up in columns.
- Typical padding: compact panels 16, cards 20 to 24, page edges 24 to 32, app sections 32 to 64, landing sections 80 to 128.

## 3. Type

- Two families at most. Keep the project's font when it is a real brand choice.
- Choose the typeface from the product's World, not from habit. Inter, Space Grotesk, Instrument Serif and Fraunces are common AI picks, so use one only with a reason. Look through a real foundry or Google Fonts and compare three candidates using the actual headline.
- Check that the font supports the user's language before you choose it.
- Sizes for apps: meta 12, secondary 13 to 14, body 14 to 15, page title 28 to 36. Reading text, inputs and all body text on phones are 16 or more.
- A headline that is the big idea can be as large as the screen allows, with `clamp()`. A headline that is not the big idea stays modest.
- Line height is 1.5 for reading and 1.0 to 1.15 for large headlines. Lines run 45 to 75 characters. Use `text-wrap: balance` on headings.
- Tracking is 0 under 16px. From 40px up, -0.02em to -0.03em usually looks better.
- Weights 400 to 600 suit most interfaces. Heavier is for a display face that carries the page.
- Sentence case. Use `tabular-nums` for figures and one number format per screen.

## 4. Color

- Use only the project's real brand colors and tokens. Follow the same color roles in user and admin screens.
- In apps, the brand color marks the primary action, the selection, focus and the one figure that matters. Everything else is neutral.
- On an expressive page, the big idea may take a full, solid field of brand color. Use it at full strength in one place. Do not wash it out into many pale boxes.
- Text has three roles: main, secondary, quiet. Contrast is 4.5:1 for text, and 3:1 for large text and control edges.
- Separate surfaces with a visible step or a hairline. A page that is entirely white or entirely black with nothing separated looks unfinished.
- Color is never the only sign of a state.
- "Change the design" does not mean dark mode or new colors. Ask first.

## 5. Copy

- Cut hard. On a hero: one headline, one line of 12 words or fewer, one action.
- The headline says what the product does, for whom, with this product's own nouns.
- Say each thing once. Remove small labels that repeat what the heading or picture already says.
- Put real results first, where they are visible without a click. If you do not have the number, ask.
- Short labels with no exclamation marks. Titles name the context (`October 2026`) instead of greeting (`Welcome back`).
- A change states its reference: `+12% vs last month`.

## 6. Icons

- One set, one size (16 or 20px), one stroke width, colored by text role.
- Literal icons from the product's domain. Remove any icon that adds nothing.

## 7. Components and states

- Cards are for separate objects: a product, a file, a person. Features and statistics can be open rows, a table, or large figures without boxes.
- Nested corners: inner radius equals outer radius minus padding, and never less than your smallest radius.
- Give each control its hover, `:focus-visible`, active, disabled and loading states.
- Loading uses a skeleton that does not jump. Empty says what to do next. Error uses human words and offers a retry.
- Slow jobs show honest progress: accepted, working, done or failed.
- Form controls are styled to match the design. Start from the native element and keep its keyboard behavior. Build a custom one only when it is just as accessible.
- A focus ring must not cover the label or the error text. Leave at least 8px around each control.
- Touch targets are at least 44px. Use `100dvh`, not `100vh`.
- Charts: one main chart leads. One accent marks what matters and the rest is neutral. Trend is a line, comparison is bars, share is one stacked bar.

## 8. Motion

- Motion explains a change or delivers the big idea. If it does neither, remove it.
- Hover and press about 150ms, menus about 220ms, a page entrance up to 500ms. A staged story can take longer, and every step must play to its end.
- Animate `transform` and `opacity`. Name the properties and never use `transition: all`.
- One staged moment per page. No endless loops, floating objects or bouncing.
- With `prefers-reduced-motion`, show the finished state. Content must be readable even if the script never runs.

## 9. Screen sizes

Check 360, 768, 1024 and 1440 wide, and also a short laptop window (1366 by 650), where hero text most often collides. A window near 820 by 700 usually needs the mobile layout. There is no sideways scroll, and dense previews simplify on a phone instead of shrinking.

Performance targets: LCP under 2.5s, INP under 200ms, CLS under 0.1. Give images a width and height.

*Parts of this file are adapted from unslop by Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop, and have been modified.*
