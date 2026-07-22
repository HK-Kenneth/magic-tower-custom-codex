Create exactly one standalone production-candidate pixel-art monster sprite for the browser game **Pixel Tower**.

## Asset identity

* Species: Slime
* Primary base colorway: Moss
* Rank: Normal
* Gameplay tier: Early
* View: Front-facing
* Animation frame: Idle Frame A only
* Intended production canvas: 48 × 48 pixels
* Intended filename: `monster_slime_normal_idle_a.png`

## Core design

Create a compact moss-green gel creature that functions as the tower’s simplest recognizable monster family.

Its identity-critical species anchor is:

* one rounded unified blob body
* one stable, slightly flattened ground-contact base
* two clearly separated front-facing eyes

The body must have a broad rounded top, compact proportions, and no separate head or torso. It should look stable, simple, readable, slightly soft, and mildly alert rather than cute, aggressive, or comedic.

## Composition

* Exactly one slime
* Centered inside a square canvas
* Full body visible
* Front-facing
* Approximately 28–34 pixels tall within the intended 48 × 48 sprite canvas
* Approximately 26–32 pixels wide
* Leave at least 2–3 pixels of clear breathing room around the visible sprite
* Stable flattened base
* No cast shadow
* No floor, scenery, frame, border, text, label, UI, or additional objects
* Do not create a sprite sheet
* Do not show multiple poses or multiple alternatives in one image

## Pixel-art requirements

* Authentic hand-placed retro RPG pixel art
* Hard square pixel clusters
* Nearest-neighbour visual character
* Crisp 1-pixel outer contour at the intended 48 × 48 scale
* No anti-aliasing
* No smooth curves
* No gradients
* No blur
* No painterly texture
* No soft transparency
* No sub-pixel detail
* No isolated noisy pixels
* No excessive dithering
* No high-resolution illustration disguised with a pixel-art filter

## Material

The slime is visually opaque.

Suggest gel-like translucency only through hard-edged internal value clusters and small surface accents. Do not use actual translucent edges, partial alpha, glow, bloom, mist, or soft light.

## Face

* Two simple symmetrical eyes in the upper third of the body
* Eyes must remain clearly separated
* Neutral, alert expression
* Dark eye shapes with tiny upper-left specular accents
* No mouth unless absolutely necessary for readability
* No eyebrows
* No human-like facial details
* No exaggerated cute expression

## Lighting

Use strict fixed lighting from the upper-left:

* highlights on upper-left surfaces
* main midtone across the central body
* shadow on lower-right surfaces
* identical lighting logic across the entire sprite
* no rim light
* no light from below
* no conflicting highlights
* no cast shadow

Follow the attached lighting reference for direction and value grouping, without copying its literal subject.

## Candidate Moss palette

Use only these seven visible colors:

* Deep outline: `#252522`
* Body shadow: `#3F5144`
* Body midtone: `#596A55`
* Body highlight: `#77816A`
* Eye dark: `#2C2C2C`
* Eye specular: `#A8B5A0`
* Surface accent: `#4A5F4A`

Do not introduce extra hues, neon colors, bright green, blue-green, yellow-green, white, black, or colourful reflections.

## Forbidden features

* spikes
* teeth
* claws
* limbs
* tentacles
* weapons
* armor
* crown
* elemental core
* fire
* frost
* dripping extensions
* aggressive expression
* human-like face
* complex surface texture
* holes through the body
* background decoration
* baked shadow
* multiple characters

## Output priority

Prioritize, in order:

1. readable silhouette at native 48 × 48 size
2. species-anchor consistency
3. strict palette discipline
4. top-left lighting
5. clean pixel clusters
6. restrained retro character

Generate Idle Frame A only. Do not generate Frame B or any variant.
