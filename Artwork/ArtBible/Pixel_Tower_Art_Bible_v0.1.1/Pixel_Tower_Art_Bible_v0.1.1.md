# Pixel Tower Art Bible

**Version 0.1.1 · Art Director Production-Test Draft**

> **Canonical source format**
>
> This Markdown file is the authoritative, AI-readable source. The DOCX edition is a formatted human-readable export. When the two formats differ, update this Markdown source first and regenerate the export.

*A shared visual production standard for monsters, NPCs, equipment, animation, variants, and UI assets.*

| **Project** | Pixel Tower / Magic Tower Codex |
| --- | --- |
| **Document status** | Production-test draft; universal rules are active, deferred items remain under review |
| **Primary output** | 48 × 48 transparent world sprites and icons; other asset classes require their own specification |
| **Intended users** | Art Director, AI image generators, sprite editors, developers |
| **Core priority** | Readability before realism |

### Machine-readable quick specification

```yaml
pixel_tower_art_spec:
  version: 0.1.1
  world_sprite_canvas: [48, 48]
  background: transparent
  production_alpha: binary_0_or_255
  anti_aliasing: false
  outline_px: 1
  shading_levels_per_material: [2, 4]
  light_direction: top_left
  saturation: low_to_medium
  neon: forbidden
  default_monster_view: front
  default_npc_view: front
  equipment_view: front_or_slight_three_quarter
  default_idle_animation:
    frames: 2
    normal_movement_px: 1
  priority_order:
    - readability
    - recognition
    - consistency
    - personality
    - detail
    - realism
```

Prepared as the initial visual authority for Species References, sprite production, animation, variants, and integration testing.

## Contents

| **1** | Purpose and Authority | **13** | Monster Hierarchy |
| --- | --- | --- | --- |
| **2** | Creative Intent | **14** | Species Reference Standard |
| **3** | World and Narrative Tone | **15** | NPC Design Rules |
| **4** | Gameplay-Driven Art Direction | **16** | Equipment Design Rules |
| **5** | Core Art Philosophy | **17** | Environment and UI Compatibility |
| **6** | Visual Language | **18** | Animation Rules |
| **7** | Camera, Framing, and Silhouette | **19** | Variant Rules |
| **8** | Lighting Rules | **20** | Prompt Templates |
| **9** | Palette Rules | **21** | Production Workflow |
| **10** | Pixel Production Specification | **22** | Folder Structure and Naming |
| **11** | Scale and Proportion System | **23** | Quality Control and Approval |
| **12** | Monster Design Rules | **24** | Version 0.1.1 Decisions and Deferred Items |

> **HOW TO USE THIS DOCUMENT**
>
> The Art Bible defines the universal visual rules. A Species Reference defines the canonical design of one creature family. A Sprite Prompt produces one approved sprite. Animation and variants are created only after the base sprite has passed review.

## 1. Purpose and Authority

*What this document controls, and what it does not.*

The Pixel Tower Art Bible is the highest-level visual authority for the project. It exists to keep artwork coherent when assets are created by different artists, different AI systems, or at different times. It should be treated as a production contract rather than a mood board.

Whenever an individual prompt, personal preference, generated image, or Species Reference conflicts with this Art Bible, the Art Bible wins unless the Art Director explicitly records a new exception in a later version.

### Requirement keywords

- **MUST / MUST NOT** — non-negotiable production requirement.
- **SHOULD / SHOULD NOT** — expected default; exceptions require a documented reason.
- **MAY** — optional choice controlled by the relevant Species or asset reference.

### The document controls

- The visual identity of the game world.
- Shared lighting, palette, outline, shading, transparency, scale, and animation rules.
- The difference between normal monsters, elite monsters, and bosses.
- The production order from idea to final asset.
- The minimum quality checks required before artwork enters the game.

### The document does not yet lock

- A final indexed master palette for every environment.
- Exact designs for each monster species.
- Final environment tilesets, UI frames, fonts, or effects.
- Final weapon tier names and progression values.
- A full cinematic animation system.

> **NON-NEGOTIABLE PRINCIPLE**
>
> Pixel Tower is a strategy game first. Artwork must make decisions easier to read; it must never hide information in decorative detail.

## 2. Creative Intent

*The emotional and historical target.*

Pixel Tower is inspired by classic Japanese Magic Tower games from the 1990s: compact dungeon exploration, visible enemies, numerical combat, keys, doors, equipment, and deliberate route planning. The visual direction should acknowledge that heritage without copying any single existing game or franchise.

The intended feeling is “a lost but playable 1990s strategy RPG restored for a modern browser.” It should feel old enough to be nostalgic, but clear enough that a new player can understand the board immediately.

### Creative keywords

| **Primary** | **Supporting** | **Avoid** |
| --- | --- | --- |
| Strategic | Methodical | Spectacle-first |
| Compact | Dungeon-like | Over-rendered |
| Readable | Iconic | Ambiguous |
| Retro | Hand-built | Modern mobile gloss |
| Mysterious | Slightly severe | Comedic clutter |
| Consistent | Systematic | Random styles |

### Design statement

Every sprite should communicate its gameplay role in less than one second at native size. The player should be able to distinguish danger, rank, species, equipment, and facing without zooming in.

## 3. World and Narrative Tone

*A vertical ruin where knowledge is stronger than reflex.*

The world is a vast sealed tower built in layers by forgotten civilizations. Each floor acts as a small tactical puzzle. Doors divide routes, keys create opportunity costs, equipment changes the arithmetic of survival, and monsters occupy space like living obstacles.

The tower is not a bright heroic playground. It is old, quiet, and functional. The player is advancing through a system that has existed for a long time. Ruined banners, worn armor, dull metals, moss, dust, low flames, stone, old magic, and restrained supernatural color are appropriate. Excessively clean fantasy surfaces are not.

### Narrative tone

- Serious but not grimdark.
- Mysterious but not visually confusing.
- Dangerous but not gory.
- Magical but not neon.
- Retro but not intentionally ugly.
- Simple but not generic.

### World logic

The art should suggest that monsters, guards, merchants, weapons, and architecture belong to the same tower ecosystem. Shared materials, matching light direction, recurring muted accents, and consistent outline behavior are more important than highly detailed lore.

## 4. Gameplay-Driven Art Direction

*Visual decisions must support tactical reading.*

Magic Tower combat is primarily mathematical. The player evaluates whether an enemy is worth fighting, which route preserves resources, and when an upgrade changes the damage result. Therefore sprites function as game symbols as much as illustrations.

### Readability priorities

1. Species first: a slime must read as a slime before its element or rank.
1. Role second: enemy, NPC, equipment, item, door, and UI icon must not be confused.
1. Hierarchy third: normal, elite, and boss status must be visible without relying only on size.
1. Variant fourth: color or small accessories may communicate element, faction, or tier.
1. Decoration last: details are kept only when they survive at 48 × 48.

### One-second test

At native size and without labels, a reviewer should be able to answer: What type of thing is this? Which species or item family is it? Is it stronger or more important than the basic version? Which direction is it facing?

### Production terminology

| **Term** | **Definition** | **Example** |
| --- | --- | --- |
| Species | The biological or structural family. | Slime, Skeleton, Dragon. |
| Variant | A controlled derivative within one species. | Moss Slime, Ember Slime, Void Slime. |
| Rank | Encounter hierarchy and narrative importance. | Normal, Elite, Boss. |
| Gameplay tier | The point in progression where the asset appears. | Early, Mid, Late. |

A complete internal description may therefore read: **Species: Slime · Variant: Ember · Rank: Normal · Gameplay tier: Mid.** Color alone must not ambiguously carry all four meanings.

> **FAILURE CONDITION**
>
> If a design becomes understandable only after enlarging it, reading a prompt, or comparing it with another image, it is not production-ready.

## 5. Core Art Philosophy

*Five words govern every asset: Simple, Readable, Recognizable, Consistent, Retro.*

| **Principle** | **Production meaning** |
| --- | --- |
| Simple | Use the fewest shapes needed to communicate the idea. Remove detail that does not improve identity, rank, or gameplay information. |
| Readable | Strong silhouette, controlled contrast, clear facing, separated limbs, and visible equipment take priority over anatomy or texture. |
| Recognizable | Use familiar visual anchors: skull and shield for a skeleton guard, broad wings and horns for a dragon, rounded body for a slime. |
| Consistent | All assets obey the same canvas, outline, lighting, palette restraint, perspective, and shading language. |
| Retro | The result should look intentionally pixel-authored: discrete clusters, stepped curves, limited colors, and no smooth digital painting behavior. |

### Order of importance

Readability > recognition > consistency > personality > detail > realism. Personality is encouraged only after the first three requirements are secure.

## 6. Visual Language

*The shared grammar of Pixel Tower artwork.*

### Shape language

- Normal monsters use compact, stable shapes and one dominant silhouette idea.
- Elite monsters use sharper angles, broader shoulders, heavier equipment, longer features, or more controlled asymmetry.
- Bosses use a dominant silhouette, a clear focal area, and multiple large shape groups without becoming noisy.
- Friendly NPCs favor open poses, visible hands or tools, and less aggressive forward projection.
- Weapons and equipment are presented as clean icons with one unmistakable functional shape.

### Line and cluster language

- Contours should form deliberate pixel stair-steps rather than soft diagonals.
- Avoid isolated single pixels unless they are intentional highlights, eyes, sparks, or texture punctuation.
- Prefer connected clusters of 2–8 pixels for shading and material description.
- Do not dither large areas by default. Dithering is a special texture tool, not a substitute for an extra shade.
- Interior lines should be fewer and lighter than the outer contour.

### Detail hierarchy

A sprite should have one primary focal point, usually the face or head; one secondary focal point, often a weapon, shield, wing, or magical core; and a quiet body mass that supports those focal points. Equal detail everywhere produces visual noise.

## 7. Camera, Framing, and Silhouette

*All assets must feel as if they were made for the same game board.*

The camera language is locked by asset class. The pose may imply depth, but it must remain readable in a tile-based, mostly frontal game. Avoid dramatic perspective, extreme foreshortening, fisheye views, or cinematic camera angles.

### Facing rules

- Monsters **MUST** face front by default. A stronger three-quarter view requires explicit approval in the Species Reference.
- NPC world sprites **MUST** face front by default.
- Equipment and item icons **MAY** use front or slight three-quarter presentation when it improves the functional silhouette.
- Player directional sprites are governed by a separate four-direction specification and are not restricted to monster idle rules.
- Facing **MUST NOT** drift between ranks, animation frames, or variants.

### Framing rules

- Use a centered or visually balanced composition.
- Keep the ground contact point stable across animation frames.
- Do not crop horns, wings, weapons, hats, or feet unless the design intentionally exceeds the normal scale as a boss.
- Maintain 2–3 transparent pixels of breathing room around normal assets when practical.
- Weapons held by characters should remain inside the same 48 × 48 canvas.

### Coordinate and anchor convention

- Canvas coordinates run from **X 0–47** left to right and **Y 0–47** top to bottom.
- Ground-based world sprites **MUST** share one approved gameplay anchor and baseline.
- The exact default ground-anchor coordinate remains provisional until the first Slime, Skeleton, NPC, and Player lineup is tested in game.
- Floating assets use the same horizontal anchor; their resting height **MUST** be documented in the Species Reference.
- Animation frames **MUST** preserve the gameplay anchor even when visible body pixels move.

### Silhouette test

Convert the sprite to one flat dark color. The species and general pose should still be recognizable. If the design collapses into an unreadable block, separate major forms or simplify overlapping parts.

![Canvas and safe-area guide for 48 x 48 sprites](assets/canvas_safe_area.png)

## 8. Lighting Rules

*One fixed light source binds the entire visual world together.*

The global light direction is fixed at the top-left. This rule applies to monsters, NPCs, equipment, weapons, items, UI icons, environmental props, and every animation frame. The light is broad and neutral rather than a sharp spotlight.

### Required behavior

- Top and left-facing planes receive the lightest values.
- Bottom and right-facing planes receive the darkest values.
- Cast shadows, when used, fall slightly down and to the right. They are optional and **MUST NOT** be baked into character sprites unless the relevant asset specification requires them.
- Metal highlights appear on upper-left edges, not as random white streaks.
- Eyes, flames, crystals, and magic may emit light, but their local glow must not reverse the global form lighting.
- The light source never moves between frames or variants.

### Forbidden behavior

- Smooth gradients in form shading; the lighting diagram represents discrete value clusters only.
- Rim lighting from the lower-right.
- Studio lighting with highlights on both sides.
- Random highlights used only to make the sprite shiny.
- Photographic gradients or soft airbrushed shadows.
- Changing the light direction to suit a pose.

![Fixed top-left lighting rule; cast shadow is illustrative only](assets/lighting_rule.png)

> **REVIEW QUESTION**
>
> Could this sprite be placed beside any other approved sprite without the light appearing to come from a different direction?

## 9. Palette Rules

*Muted, limited, and functional color is the default.*

Pixel Tower uses a low-saturation retro RPG palette. Color should support material, species, danger, faction, and gameplay clarity. It should not compete with the strategic board or resemble modern neon mobile-game effects.

### Global palette restrictions

- Low to medium saturation.
- No neon colors.
- Limited colors per asset.
- No photographic gradients.
- No unnecessary hue shifts between neighboring pixels.
- Avoid pure white and pure black except for tiny controlled accents.
- Use warm or neutral highlights and cooler or deeper shadows only when the material remains readable.

### Recommended color budget

| **Asset type** | **Typical total colors** | **Notes** |
| --- | --- | --- |
| Simple item / icon | 4–7 | Outline included. |
| Normal monster | 6–10 | Usually 1 outline, 3–5 body colors, 1–3 accents. |
| Elite monster | 8–13 | Additional material or rank accents allowed. |
| Boss | 10–16 | More groups allowed, but each group remains limited. |
| Two-frame animation | Same palette | Do not invent frame-specific colors. |

### Provisional foundation palette

The following colors are a direction-setting base, not yet a final indexed palette. Species References may choose a controlled subset and add only the minimum required species colors.

| **Deep Outline
#252522** | **Warm Outline
#3B342E** | **Stone Shadow
#4B4B46** |
| --- | --- | --- |
| **Stone Mid
#6B6A61** | **Stone Light
#989485** | **Bone Shadow
#756A58** |
| **Bone Mid
#A89779** | **Bone Light
#C4B99B** | **Rust Shadow
#674334** |
| **Rust Mid
#8A5B42** | **Rust Light
#A87954** | **Moss Shadow
#3F5144** |
| **Moss Mid
#596A55** | **Moss Light
#77816A** | **Arcane Shadow
#4B4B68** |
| **Arcane Mid
#686985** | **Arcane Light
#8889A1** | **Warning Accent
#A06A4F** |

### Reserved gameplay color semantics

Colors that carry direct gameplay meaning are reserved. This includes key and door families, healing and magic items, warning states, and any later UI status colors. Species variants **MUST NOT** use a reserved gameplay color as their dominant accent without Art Director review.

A gameplay color should also have a secondary shape, value, pattern, or icon cue so that important information is not communicated by hue alone. Exact reserved hex values will be locked after environment and UI testing.

### Elemental color

Elemental variants should not be made by shifting the entire sprite to a bright hue. Preserve the species base colors and change selected accents, surface effects, eyes, core, cracks, or secondary materials. A fire skeleton is still a skeleton first.

## 10. Pixel Production Specification

*Technical requirements for every deliverable.*

### Asset class matrix

| **Asset class** | **Default canvas** | **Background** | **Default view** | **Animation** |
| --- | ---: | --- | --- | --- |
| Monster world sprite | 48 × 48 | Transparent | Front | Two-frame idle |
| NPC world sprite | 48 × 48 | Transparent | Front | Optional two-frame idle |
| Player world sprite | 48 × 48 | Transparent | Four directions | Two walk frames per direction; separate specification |
| Equipment icon | 48 × 48 | Transparent | Front / slight three-quarter | None |
| Item pickup | 48 × 48 | Transparent | Front | Optional subtle idle |
| Environment tile | 48 × 48 unless tileset spec overrides | Opaque or transparent | Map perspective | Usually none |
| UI icon | Defined by UI specification | Transparent | Icon view | Usually none |
| Art Bible diagram | Unrestricted | Presentation background | Explanatory | None |

The 48 × 48 sprite rules apply to world sprites and icons. Environment, UI, portraits, and explanatory diagrams require their own class-specific rules where stated.

| **Property** | **Required standard** |
| --- | --- |
| World sprite / standard icon canvas | 48 × 48 pixels. |
| Background | Fully transparent RGBA. |
| Anti-aliasing | None. Hard pixel edges only. |
| Outline | 1 px outer outline; selective interior lines. |
| Shading | 2–4 levels per material or color family. |
| Upscaling | Nearest-neighbor only. |
| File format | PNG for production sprites. |
| Color mode | RGBA, 8-bit per channel. Production world sprites and icons use binary alpha only: 0 or 255. Partial alpha requires a separate effects specification. |
| Frame alignment | Same canvas, anchor, and scale across frames. |
| Unused pixels | Fully transparent with RGB values cleared where practical; no hidden matte or background color. |

### Outline rules

- Default outer contour is one pixel thick.
- The contour may use a very dark warm or neutral color instead of pure black.
- Selective colored outlines may appear on lit upper-left edges, but the silhouette must remain closed and readable.
- Do not double-outline the full sprite.
- Do not add a soft shadow, glow halo, or anti-aliased fringe around the contour.

### Shading rules

- Use flat clusters with clear value separation.
- Two levels are sufficient for very small or simple materials.
- Three levels are the default: shadow, midtone, highlight.
- Four levels are reserved for major forms, bosses, or materials requiring extra separation.
- Highlights should be sparse and intentional.

### Source artwork versus production PNG

Generated artwork is not automatically production artwork. AI output **MAY** be retained as source material, but a production PNG **MUST** pass technical cleanup.

Production PNG requirements:

- Exactly 48 × 48 for world sprites and standard icons.
- Alpha values are binary: **0 or 255 only**.
- Palette and pixel clusters have been inspected at native resolution.
- Canvas position, facing, anchor, and baseline match the approved reference.
- No hidden background, matte fringe, soft glow, or generator artefact remains.

### Transparency check

Inspect the sprite over black, white, and mid-gray backgrounds. There must be no white fringe, matte edge, semi-transparent anti-aliasing, or forgotten background pixels. Effects that genuinely require partial alpha must wait for a dedicated effects specification.

## 11. Scale and Proportion System

*Power is communicated through more than raw size.*

World sprites and standard equipment icons share a 48 × 48 canvas, but not every subject fills it equally. A coherent size system prevents a rat, knight, dragon, potion, and sword from appearing randomly scaled.

| **Class** | **Recommended height** | **Visual mass** | **Typical use** |
| --- | --- | --- | --- |
| Small creature | 18–28 px | Low | Bats, rats, tiny slimes, insects. |
| Normal creature | 28–38 px | Medium | Core enemy roster. |
| Large normal / elite | 34–42 px | Medium-high | Armored, horned, winged, or upgraded enemies. |
| Boss | 40–46 px | High | Major encounters; may use wings or weapons near edges. |
| Humanoid NPC | 30–40 px | Medium | Merchants, guards, sages. |
| Equipment icon | 24–38 px | Centered | Readable object, not realistic scale. |

### Proportion rules

- Heads, hands, weapons, and shields may be enlarged for readability.
- Feet should establish a stable ground line.
- Thin weapons should be at least 1 px thick and usually 2 px at their important sections.
- Small facial features should not depend on realistic anatomy.
- Boss power should also come from silhouette width, horn or wing span, armor, posture, and focal accents.

> **SCALE WARNING**
>
> Do not make every elite or boss simply 20% larger. Rank must also be expressed through shape, material, posture, and controlled accents.

## 12. Monster Design Rules

*Every monster must be a clear game symbol and a believable member of its species.*

### Required design components

1. Species anchor: the instantly recognizable feature that defines the creature family.
1. Silhouette hook: one large shape that separates it from other families.
1. Face or focal point: a readable area where the eye lands first.
1. Material plan: skin, bone, cloth, metal, scale, slime, stone, flame, or magic.
1. Hierarchy signals: the visible features that communicate normal, elite, or boss status.
1. Variant zones: specific areas allowed to change for elements or tiers.

### Monster readability rules

- The head and torso may merge only if the species remains unmistakable.
- Eyes should be readable but not automatically neon.
- Weapons must not hide the body silhouette.
- Multiple limbs, wings, horns, and tails must be separated through value or spacing.
- Damage, gore, or decay should remain symbolic and mild.
- Do not add random spikes merely to make a monster stronger.

### Species identity before personality

The first approved sprite for a species establishes the canonical body construction. Individual monsters may later gain personality, but the base anatomy, proportions, face placement, and major silhouette must remain stable enough that all variants read as one family.

## 13. Monster Hierarchy

*Normal, Elite, and Boss must be readable as a deliberate progression.*

| **Feature** | **Normal** | **Elite** | **Boss** |
| --- | --- | --- | --- |
| Purpose | Common tactical obstacle. | Threatening upgrade or floor guardian. | Major encounter or progression gate. |
| Silhouette | One dominant shape. | One dominant shape plus 1–2 rank features. | Multiple large shape groups with one clear focal point. |
| Scale | Small to medium. | Medium to large. | Large, near canvas limits. |
| Palette | Most limited. | Additional accent or material. | Broader but controlled palette. |
| Equipment | None or simple. | Heavier, sharper, or upgraded. | Signature weapon, armor, crown, wings, core, or aura. |
| Animation | Minimal idle. | Minimal idle with rank feature movement. | Minimal but more commanding; still not a redesign. |
| Detail | Low. | Moderate. | Highest, with quiet zones preserved. |

### Normal monsters

Normal monsters should be economical. Their design needs to survive repetition across many floors. They should not consume the visual attention reserved for elites, bosses, rare equipment, or the player.

### Elite monsters

Elite monsters are recognizably related to a normal species but display an intentional upgrade: heavier armor, larger horns, a sharper posture, a weapon, a crest, a cloak, a second material, or a more dangerous accent. The upgrade should be understandable without changing the creature into a different species.

### Boss monsters

Bosses may introduce a unique silhouette and signature feature, but they still follow the same pixel, palette, lighting, and outline rules. A boss is not permission to switch to a different rendering style.

> **HIERARCHY TEST**
>
> Show the three ranks in grayscale. The elite and boss should still read as more important through shape and value structure, not only through color.

## 14. Species Reference Standard

*The Species Reference is the bridge between the Art Bible and individual sprites.*

A Species Reference defines one creature family before production begins. It prevents multiple AI systems from independently reinventing the same species. It should be approved before requesting large numbers of sprites or variants.

### Required Species Reference fields

| **Field** | **Required content** |
| --- | --- |
| Species name | Canonical English name and optional internal ID. |
| Gameplay role | Common enemy, ranged enemy, armored enemy, elite family, boss family, etc. |
| Core concept | One-sentence fantasy idea. |
| Species anchor | The feature that cannot be removed. |
| Body construction | Head, torso, limbs, wings, tail, posture, and relative proportions. |
| Face language | Eye placement, mouth, skull shape, expression range. |
| Silhouette rules | Required large shapes and forbidden overlaps. |
| Material map | Which body areas are skin, bone, cloth, metal, scale, slime, stone, or magic. |
| Base palette | Approved colors or color families. |
| Hierarchy plan | How normal, elite, and boss versions differ. |
| Variant zones | Exactly which parts may change. |
| Animation candidates | Breathing, wing flap, cape motion, flame flicker, etc. |
| Do-not-change list | Identity-critical features. |
| Negative cues | Styles or features the AI must avoid. |
| Approved reference sprite | The visual source of truth after approval. |

### Species lock

Once a species base sprite is approved, later prompts should reference it explicitly and use “preserve design” language. Re-generating from only a text description is not considered a controlled continuation because proportions and facial construction may drift.

> **PRODUCTION RULE**
>
> Art Bible first. Species Reference second. Sprite third. Animation fourth. Variant last.

## 15. NPC Design Rules

*NPCs must read as interactive, not hostile, while remaining part of the same world.*

NPCs include merchants, guards, sages, prisoners, blacksmiths, healers, guides, and story characters. They share the same 48 × 48 technical standard and top-left lighting, but their poses and silhouettes should be less aggressive than monsters.

### Friendly readability cues

- Open or neutral stance.
- Visible tool, book, staff, bag, lantern, counter item, or occupation symbol.
- Less forward-pointing weapon geometry.
- Clear face or head direction.
- Moderate contrast; avoid boss-like aura unless narratively required.

### NPC hierarchy

Ordinary NPCs should remain quieter than elites and bosses. Important NPCs may receive a distinctive cloak, headpiece, color accent, or prop, but must not accidentally resemble loot or an enemy.

### Portrait versus world sprite

This version of the Art Bible governs world sprites only. Larger dialogue portraits, if introduced, may use a separate specification while preserving species, costume, palette, and lighting identity.

## 16. Equipment Design Rules

*Weapons and armor are game symbols, not miniature product renders.*

Equipment includes swords, shields, armor, helmets, accessories, keys, relics, and upgrade items. Every icon must communicate its type and tier at native size. The functional silhouette comes before ornament.

### General equipment rules

- Use a clean front or slight three-quarter presentation.
- Place the item on a transparent 48 × 48 canvas.
- Keep the item centered with balanced negative space.
- Use the same top-left light source as characters.
- Use 1 px outline and 2–4 shading levels per material.
- Avoid photoreal metal, lens flares, soft glow, and excessive engraving.
- Tier progression must remain within one recognizable item family.

### Weapon family progression

| **Tier signal** | **Preferred method** | **Avoid** |
| --- | --- | --- |
| Material | Iron → copper/bronze → silver → gold or magical alloy. | Changing the whole weapon shape each tier. |
| Shape | Slightly broader blade, stronger guard, improved balance. | Random spikes and fantasy clutter. |
| Accent | Gem, rune, wrap, or edge color. | Full neon aura. |
| Value | Higher contrast and cleaner highlights. | Pure white metal everywhere. |
| Condition | Basic may be worn; high tier may be cleaner. | Photographic scratches. |

### Armor and shields

Armor icons should emphasize the chest, shoulder, helm, or shield silhouette rather than showing a complete mannequin. Shields require an unmistakable outer shape and central motif. Do not use tiny heraldic detail that disappears at native size.

### Held equipment consistency

When equipment appears in a monster or NPC sprite, preserve the approved item family shape where practical. The world sprite may simplify it, but should not invent a contradictory design.

## 17. Environment and UI Compatibility

*Character art must coexist with maps, tiles, and information overlays.*

Although this version focuses on characters and equipment, every asset must remain readable on dungeon floors, stone walls, doors, gates, item tiles, and UI panels. Character contrast should be evaluated in context, not only on a transparent checkerboard.

### Environment compatibility rules

- Do not use the exact same value and hue as the most common floor tile across the entire silhouette.
- Use outline and internal value separation to prevent camouflage.
- Avoid large transparent holes that allow busy tiles to break the body shape.
- Ground shadows are optional and must not be baked into sprites unless the game uses them consistently.
- Effects should not extend so far that adjacent tiles become visually ambiguous.

### UI compatibility

- Equipment icons must remain legible at inventory scale.
- Boss or elite indicators should not rely on tiny text.
- Color coding must have a secondary shape or value cue when it carries gameplay meaning.
- Sprites should be tested over light, dark, warm, and cool sample backgrounds.

> **FUTURE DOCUMENT**
>
> A dedicated Environment and UI Bible may later define tileset dimensions, wall perspective, doors, floor materials, HUD frames, typography, and effects.

## 18. Animation Rules

*Idle animation adds life without changing design.*

The default production target is a two-frame idle animation. Animation is intentionally minimal because the game emphasizes strategy and must remain visually calm. The second frame is a controlled modification of the approved base sprite, not a new interpretation.

### Allowed idle motion

- Breathing: torso or body rises or expands by approximately 1 px.
- Wing flap: small angle change or 1–2 px tip movement.
- Cape movement: one edge shifts by 1 px.
- Flame flicker: shape cluster changes while palette and core remain stable.
- Tail or antenna movement: small tip change.
- Slime pulse: body compresses or rises by 1 px.
- Floating: body moves up or down by 1 px while effects remain controlled.

### Forbidden animation changes

- No redesign between frames.
- No change to species anatomy, face, armor, weapon, palette, scale, or light direction.
- No dramatic pose change.
- No camera movement or rotation.
- No smooth interpolation, blur, smear, or anti-aliasing.
- No frame-specific outline color.
- No moving the ground contact point unless the creature is explicitly floating.

### Movement budget

Most animated pixels should move by one pixel. A two-pixel movement is reserved for wing tips, tails, loose cloth, flames, or large bosses when one pixel is visually ineffective. Large internal redraws are not allowed. The gameplay anchor and approved baseline remain fixed unless the asset is explicitly classified as floating.

![Two-frame idle animation guide with locked baseline and one-pixel change marking](assets/idle_animation.png)

### Frame order and playback

Default sequence: Frame A → Frame B → Frame A. Recommended test speed is approximately 350–600 ms per frame, adjusted by species. The animation should feel calm at the map scale and should not distract from player movement or combat decisions.

## 19. Variant Rules

*Variants preserve species identity and communicate controlled differences.*

A variant is derived from an approved base sprite. It may represent element, faction, rank, environment, equipment, or difficulty. It is not an opportunity to redesign the species.

### What must remain unchanged

- Core body construction.
- Head and face placement.
- Silhouette anchor.
- Pose and facing.
- Canvas position and scale.
- Outline behavior.
- Global light direction.
- Animation logic, unless the variant adds one clearly defined moving element.

### What may change

- Approved variant color zones.
- Eyes, core, cracks, flame, slime interior, cloth accent, or small ornaments.
- One controlled material substitution.
- Small environmental detail such as frost edge, moss patch, or ash marks.
- Rank equipment defined by the Species Reference.

### Recommended variant strength

| **Variant level** | **Change amount** | **Example** |
| --- | --- | --- |
| Light | 5–15% of visible pixels | Eye color, cloth accent, small rune. |
| Moderate | 15–30% | Selected material shift, elemental cracks, small equipment. |
| Strong | 30–40% | Elite armor or boss feature, while anatomy stays fixed. |
| Too far | More than 40% without explicit approval | Likely a new species or redesign. |

> **VARIANT TEST**
>
> Place the base and variant in grayscale silhouette. They should still be immediately recognizable as the same species family.

## 20. Prompt Templates

*Reusable prompt structures for controlled multi-AI production.*

The following templates are designed to be copied into an image-generation workflow. Replace bracketed fields with approved content. Keep the non-negotiable technical language intact. When an approved reference image exists, attach it and explicitly instruct the model to preserve the design.

### 20.1 Species Prompt — concept and reference development

```text
Create a production-ready species concept for the Pixel Tower game.

PROJECT STYLE
- Inspired by classic Japanese Magic Tower strategy RPGs from the 1990s.
- Simple, readable, recognizable, consistent, retro pixel-art design.
- Strategy readability is more important than realism or spectacle.
- Muted low-saturation retro RPG palette; no neon.
- Fixed top-left lighting.

SPECIES
- Name: [SPECIES NAME]
- Gameplay role: [ROLE]
- Core concept: [ONE-SENTENCE CONCEPT]
- Species anchor: [IDENTITY-CRITICAL FEATURE]
- Body construction: [HEAD / BODY / LIMBS / WINGS / TAIL]
- Materials: [SKIN / BONE / METAL / CLOTH / SCALE / SLIME / MAGIC]
- Normal / Elite / Boss progression: [HIERARCHY PLAN]
- Allowed variant zones: [AREAS THAT MAY CHANGE]
- Forbidden changes: [DO-NOT-CHANGE LIST]

DELIVERABLE
Develop a clear species design specification suitable for later 48 × 48 sprites. Prioritize silhouette, proportions, focal point, palette plan, hierarchy signals, and animation candidates. Do not produce unrelated alternate species. Do not add modern mobile-game gloss, neon effects, photorealism, anime rendering, soft gradients, or excessive detail.
```

### 20.2 Sprite Prompt — approved single-frame sprite

```text
Create one game-ready pixel-art sprite for Pixel Tower.

SUBJECT
- Species / item: [NAME]
- Rank: [NORMAL / ELITE / BOSS / EQUIPMENT TIER]
- Facing / view: [FRONT OR SLIGHT THREE-QUARTER FRONT]
- Canonical design: [PASTE APPROVED SPECIES REFERENCE OR ATTACH APPROVED BASE IMAGE]
- Required features: [FEATURE LIST]
- Forbidden changes: [DO-NOT-CHANGE LIST]

NON-NEGOTIABLE ART RULES
- Exactly 48 × 48 pixels.
- Transparent background with binary alpha only: 0 or 255.
- True pixel art, no anti-aliasing.
- 1 px outer outline.
- 2–4 shading levels per material.
- Fixed top-left lighting; shadows fall lower-right.
- Low-saturation, limited retro RPG palette.
- No neon, no soft glow, no gradients, no photorealism.
- No baked cast shadow unless explicitly requested by the asset specification.
- Strong readable silhouette at native size.
- Centered and fully contained in the canvas with stable ground contact.

OUTPUT
Return one clean sprite only. No text, frame, mock-up, background, floor tile, checkerboard, drop shadow, or multiple options.
```

### 20.3 Animation Prompt — second idle frame

```text
Using the attached approved Pixel Tower base sprite as Frame A, create Frame B for a two-frame idle animation.

PRESERVE EXACTLY
- Same 48 × 48 transparent canvas with binary alpha only: 0 or 255.
- Same species design, anatomy, face, pose, equipment, palette, outline, scale, anchor, and top-left lighting.
- Same pixel-art style with no anti-aliasing.

ANIMATION ACTION
- Motion type: [BREATHING / SMALL WING FLAP / CAPE MOVEMENT / SLIME PULSE / FLAME FLICKER / FLOATING]
- Movement budget: usually 1 px; maximum 2 px only for [SPECIFIC PART].
- Ground contact: [LOCKED / FLOATING EXCEPTION].

DO NOT
- Do not redesign, rotate, resize, recolor, re-pose, add details, remove details, or change the expression.
- Do not add motion blur, smear frames, glow, background, shadow, or extra frames.

OUTPUT
Return only Frame B as a 48 × 48 transparent PNG-compatible pixel sprite.
```

### 20.4 Variant Prompt — controlled derivative

```text
Create a controlled variant of the attached approved Pixel Tower base sprite.

BASE IDENTITY TO PRESERVE
- Species: [SPECIES]
- Same anatomy, face placement, pose, silhouette anchor, canvas position, scale, outline, and fixed top-left lighting.
- Keep at least [60–85]% of the visible design unchanged.

VARIANT
- Variant name: [NAME]
- Purpose: [ELEMENT / FACTION / ELITE / BOSS / ENVIRONMENT / EQUIPMENT]
- Allowed changes: [EXACT COLOR ZONES / MATERIAL / SMALL ACCESSORY / EFFECT]
- Required unchanged features: [LIST]
- Palette direction: muted, limited, low saturation; no neon.

TECHNICAL RULES
- Exactly 48 × 48 pixels, transparent background with binary alpha only: 0 or 255.
- No anti-aliasing.
- 1 px outline.
- 2–4 shading levels per material.
- No background, text, frame, floor tile, glow halo, or multiple options.

OUTPUT
Return one variant sprite only. It must be immediately recognizable as the same species family.
```

### 20.5 Universal negative prompt

```text
Avoid: photorealism, digital painting, anime key art, chibi illustration, vector art, smooth gradients, anti-aliasing, sub-pixel edges, soft shadows, bloom, lens flare, neon colors, glossy mobile-game rendering, cinematic perspective, extreme foreshortening, complex background, floor tile, UI frame, text, watermark, signature, multiple sprites, sprite sheet unless requested, random redesign, inconsistent light direction, excessive detail, noisy dithering, color banding, semi-transparent fringe, baked cast shadow unless specified.
```

## 21. Production Workflow

*A controlled sequence reduces style drift and wasted generation quota.*

The production workflow is intentionally sequential. Each stage creates the reference required by the next stage. Skipping stages increases the chance that multiple AI systems produce incompatible assets.

| **Stage** | **Purpose** | **Exit requirement** |
| --- | --- | --- |
| 1. Art Bible | Define universal visual and technical rules. | Approved document version. |
| 2. Species Reference | Define one species family, identity, hierarchy, palette, variant zones, and animation candidates. | Approved species specification. |
| 3. Base Sprite | Generate and refine the canonical normal or primary sprite. | Approved 48 × 48 PNG. |
| 4. Animation | Create Frame B from the approved base sprite. | Approved two-frame idle set. |
| 5. Variant | Create elite, elemental, faction, or tier derivatives while preserving identity. | Approved variant sprites. |
| 6. Integration | Name, store, test on game backgrounds, and connect to code. | Production asset in repository. |

### Generation strategy across multiple AI systems

Different AI systems may be assigned different species only after all systems receive the same Art Bible and the relevant Species Reference. Do not ask AI乙, AI丙, and AI丁 to independently invent the visual rules. They may execute separate assignments, but all assignments must begin from shared approved references.

### Recommended review gates

- Gate A — species concept approved.
- Gate B — base sprite silhouette and palette approved.
- Gate C — technical cleanup complete at 48 × 48.
- Gate D — idle frame preserves design.
- Gate E — variants remain within the species lock.
- Gate F — in-game readability test passed.

### Human cleanup

AI output should be treated as source material, not automatically final art. A pixel editor may be required to remove anti-aliasing, repair transparency, simplify clusters, correct outlines, align frames, reduce colors, or restore the approved silhouette.

## 22. Folder Structure and Naming

*A predictable asset library is part of visual consistency.*

### Recommended folder structure

Each species owns one canonical reference file inside its production folder. Do not maintain a second top-level Species Reference copy.

```text
Artwork/
├── ArtBible/
│   ├── Pixel_Tower_Art_Bible_v0.1.1.md
│   ├── assets/
│   ├── Exports/
│   │   └── Pixel_Tower_Art_Bible_v0.1.1.docx
│   └── Archive/
├── Monsters/
│   ├── Slime/
│   │   ├── species_slime_reference_v01.md
│   │   ├── ReferenceImages/
│   │   ├── Base/
│   │   ├── Animation/
│   │   ├── Variants/
│   │   ├── Source/
│   │   └── Archive/
│   ├── Skeleton/
│   └── Dragon/
├── Equipment/
│   ├── Weapons/
│   ├── Shields/
│   ├── Armor/
│   └── Items/
├── NPC/
│   ├── Merchant/
│   ├── Guard/
│   └── Story/
├── Player/
│   ├── Reference/
│   ├── Base/
│   ├── Walk/
│   └── Source/
├── UI/
│   ├── Icons/
│   ├── Frames/
│   └── Effects/
└── Review/
    ├── Pending/
    └── Rejected/
```

### Single source of truth

- The canonical Species Reference lives inside its species folder.
- `Review/Pending` is temporary. Once approved, an asset moves to the correct production folder; it is not duplicated in a second `Approved` folder.
- Rejected work may be retained for audit or prompt learning, but **MUST NOT** be reused as a visual reference without explicit approval.

### Naming convention

Use lowercase snake_case for production PNG files. Keep names descriptive, stable, and sortable. Avoid spaces, “final_final,” dates inside filenames, or AI-generated random names.

| **Asset** | **Pattern** | **Example** |
| --- | --- | --- |
| Base monster | monster_[species]_[rank]_idle_a.png | monster_slime_normal_idle_a.png |
| Second frame | monster_[species]_[rank]_idle_b.png | monster_slime_normal_idle_b.png |
| Variant | monster_[species]_[variant]_[rank]_idle_a.png | monster_slime_ember_elite_idle_a.png |
| Weapon | equip_weapon_[family]_[tier].png | equip_weapon_sword_iron.png |
| Shield | equip_shield_[family]_[tier].png | equip_shield_round_iron.png |
| NPC | npc_[role]_[name-or-variant]_idle_a.png | npc_merchant_basic_idle_a.png |
| Species reference | species_[name]_reference_v##.md | species_skeleton_reference_v01.md |

### Source retention

Keep original prompts, source images, and edit files inside the species `Source` folder. Keep rejected experiments in the relevant species `Archive` or the shared `Review/Rejected` folder. Production directories contain only approved, game-ready assets.

## 23. Quality Control and Approval

*Every asset must pass artistic, technical, and gameplay checks.*

### A. Technical checklist

- ☐ Canvas is exactly 48 × 48.
- ☐ Background is truly transparent; alpha values are 0 or 255 only.
- ☐ No anti-aliasing or semi-transparent edge pixels.
- ☐ 1 px outline is consistent and closed where required.
- ☐ Palette is limited and low saturation.
- ☐ Shading uses 2–4 levels per material.
- ☐ Top-left lighting is consistent.
- ☐ File is correctly named, stored in the single canonical production location, and not duplicated in Review.

### B. Art-direction checklist

- ☐ Species or item is recognizable at native size.
- ☐ Silhouette is clear in one flat color.
- ☐ Primary focal point is obvious.
- ☐ Normal / Elite / Boss hierarchy is visible.
- ☐ Detail supports identity rather than noise.
- ☐ No modern glossy, neon, or photoreal rendering behavior.
- ☐ Design matches the approved Species Reference.

### C. Animation checklist

- ☐ Frame B preserves the approved design.
- ☐ Movement is small and intentional.
- ☐ Anchor and ground contact are stable.
- ☐ Palette and lighting do not change.
- ☐ Playback feels calm and readable.
- ☐ No accidental flicker from inconsistent outlines or shading.

### D. In-game checklist

- ☐ Readable on representative light and dark floor tiles.
- ☐ Does not blend into the most common environment values.
- ☐ Does not visually invade neighboring tiles.
- ☐ Role and rank are understandable without labels.
- ☐ Equipment icon remains readable at UI scale.
- ☐ Animation does not distract from movement or strategy.

### Gold standard lineup

After the first production pipeline is approved, create one native-size lineup showing at minimum:

**Player · Slime · Skeleton · NPC · Sword · Boss**

The lineup becomes the primary visual calibration reference for scale, outline, palette discipline, facing, lighting, and detail density. Add paired **DO / DON'T** examples for anti-aliasing, wrong light direction, uncontrolled variants, and over-detailed sprites. Until that lineup exists, the Art Bible and approved Species Reference remain the written authority.

### Approval states

| **State** | **Meaning** | **Allowed next step** |
| --- | --- | --- |
| Draft | Early concept or generated output. | Internal review only. |
| Needs cleanup | Direction is useful, but technical or pixel corrections remain. | Pixel edit and resubmit. |
| Species approved | Canonical identity is locked. | Generate base sprite or controlled derivatives. |
| Sprite approved | Game-ready base sprite. | Animation and variants may begin. |
| Production approved | All checks passed. | Integrate into repository. |
| Rejected | Conflicts with Art Bible or species identity. | Archive; do not use as reference. |

> **APPROVAL DISCIPLINE**
>
> The most visually impressive option is not automatically the correct option. Choose the sprite that best obeys the shared system and remains readable in gameplay.

## 24. Version 0.1.1 Decisions and Deferred Items

*What is locked now, what changed in v0.1.1, and what should be tested before v0.2.*

### Locked in v0.1.1

- Classic 1990s Japanese Magic Tower inspiration.
- Strategy and readability above visual spectacle.
- Simple, readable, recognizable, consistent, retro art philosophy.
- 48 × 48 transparent pixel sprites.
- No anti-aliasing.
- 1 px outline.
- 2–4 shading levels.
- Fixed top-left lighting for all assets.
- Low-saturation, limited retro RPG palette; no neon.
- Normal / Elite / Boss hierarchy.
- Two-frame idle animation with small movement and no redesign.
- Workflow: Art Bible → Species Reference → Sprite → Animation → Variant.
- Default front-facing view for monsters and NPC world sprites.
- Species / Variant / Rank / Gameplay Tier are separate production fields.
- Production world sprites and icons use binary alpha: 0 or 255 only.
- Ground anchors and baselines must remain stable; exact shared coordinates remain under test.
- One canonical Species Reference per species folder; no duplicate Approved library.

### To be tested before v0.2

- Which exceptional species, if any, require an approved stronger three-quarter view.
- Final indexed master palette and exact color count.
- Shared ground line and exact anchor coordinates for all humanoids.
- Whether bosses remain 48 × 48 or receive rare multi-tile exceptions.
- Environment tileset specification.
- Player-character directional sprite specification.
- UI icon and font specification.
- Standard animation speed per creature class.
- Whether selective colored outlines are allowed globally or only on highlights.
- Exact equipment tier materials and naming.

### v0.1.1 change record

- Added a machine-readable quick specification and MUST / SHOULD / MAY requirement language.
- Added asset-class boundaries so 48 × 48 world-sprite rules are not misapplied to every future asset.
- Locked default facing rules and documented coordinate / anchor behavior.
- Added binary-alpha production requirements and separated source artwork from production PNGs.
- Added Species / Variant / Rank / Gameplay Tier definitions and reserved gameplay-color guidance.
- Simplified the folder structure to one canonical Species Reference per species.
- Replaced the canvas, idle-animation, and lighting diagrams with clarified non-overlapping versions.
- Added the future Gold Standard lineup requirement.

### Recommended next deliverable

Create Pixel Tower Species Reference v0.1 for **Slime**, then use it to test one complete pipeline: base sprite, two-frame idle animation, elite variant, and one elemental variant. Record every ambiguity discovered and update this Art Bible to v0.2 only after the in-game test.

> **ART DIRECTOR SIGN-OFF**
>
> Version 0.1 is ready to guide controlled experimentation. It is not intended to prevent iteration; it is intended to make iteration comparable, reviewable, and reusable.

### Appendix A — AI Artist Handoff Card

Attach this page or copy its contents whenever a sprite assignment is handed to a new AI system or external artist. It is a compact reminder, not a replacement for the full Art Bible or the relevant Species Reference.

| **Always** | **Never** |
| --- | --- |
| 48 × 48 transparent canvas with binary alpha. | Anti-aliasing, gradients, bloom, or soft glow. |
| 1 px outline and 2–4 shading levels. | Neon colors or glossy mobile-game rendering. |
| Fixed top-left lighting; cast shadow only when specified. | A new light direction or an unapproved baked ground shadow. |
| Low-saturation limited retro palette. | Photoreal textures or cinematic perspective. |
| Clear front-facing silhouette at native size by default. | Extra props, backgrounds, text, frames, or mock-ups. |
| Preserve the approved species design. | Redesign during animation or variant generation. |

### Required assignment package

- Current Art Bible version.
- Approved Species Reference.
- Approved base sprite, when animation or variants are requested.
- Exact deliverable name and folder path.
- Explicit allowed changes and do-not-change list.
- One responsible reviewer for approval.

### Minimum handoff sentence

```text
Follow Pixel Tower Art Bible v0.1 and the attached approved Species Reference. Preserve the canonical design. Return one 48 × 48 transparent pixel-art asset only, using binary alpha, the approved facing and anchor, fixed top-left lighting, no anti-aliasing, no neon, no baked cast shadow unless specified, and no redesign.
```

**READABILITY BEFORE REALISM**

Art Bible v0.1.1  •  End of document
