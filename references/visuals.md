# Visuals

Dashboards, settings and most app screens need no picture. Their content is the visual. Heroes and empty states often do need one.

## Choose in this order

1. **The product itself, built in code.** Show the single moment that proves the headline, not the whole app: one week with a booked slot, one diff with a comment. Plausible sample rows are fine. Invented customers or results are not.
2. **A real asset from the user:** a photo, an illustration, an object, a place.
3. **Something drawn in code:** type, SVG, canvas or a small interactive scene built from the product's World.
4. **A generated image,** only if an image tool is connected. Show the prompt and ask before every paid run.

Use stock photos only with a license that allows it. Never use images taken from a reference site.

## Describe the scene in one sentence

"A small lighthouse on a dark coast with its beam reaching into fog." If one sentence cannot hold it, it is not clear yet.

Avoid glossy blobs, orbs, nebulas, liquid chrome, floating cubes, neon circuits, holograms, glowing brains, robots, rockets, crystals and purple-blue abstractions, unless the product is really about them.

## Prompt order for a generated image

1. Subject: concrete and physical.
2. Setting: simple.
3. Light and palette: name the page background color and the light direction.
4. Style: one only, and the same across the page.
5. Composition: where the subject sits, and where calm space is left for text.
6. Exclusions: no text, letters, logos, interface or watermark.
7. Format: the slot's ratio at twice its size.

Judge the result against the sentence. If it is wrong, change the prompt instead of running it again.

## Place it

- WebP or AVIF at 2x, with a real `alt`, a width and a height. Load a hero image with high priority.
- An image edge should be a clean crop or blend fully into the page. A dark rectangle on a slightly different dark page looks broken. A `mask-image` fade is allowed for this.
- Text over a photo needs enough contrast at every width. A plain dark scrim is allowed for this.
- Save files in the project. Do not link to temporary URLs.
- If the asset is missing, tell the user and give the prompt or the shot list in your reply. Do not put a "placeholder" label on the page.

*Parts of this file are adapted from unslop by Damir Sokolovsky, CC BY 4.0, https://github.com/heydamir/unslop, and have been modified.*
