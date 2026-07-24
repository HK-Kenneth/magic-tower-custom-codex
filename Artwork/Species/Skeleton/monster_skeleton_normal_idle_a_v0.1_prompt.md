The attached files are authoritative production references for a browser pixel-art game.



The two Markdown documents define the approved art direction and Skeleton species specification.



The three uploaded images are technical direction references only:



use the canvas image for safe-area and framing guidance

use the lighting image for the fixed upper-left lighting rule

use the animation image only for general sprite consistency principles



Do not reproduce the diagrams, text, arrows, grids, labels, example characters, or backgrounds from the reference images inside the generated asset.



Now create the image according to the complete production prompt below:

Create one game-ready pixel-art sprite for Pixel Tower: monster_skeleton_normal_idle_a.png

SUBJECT
- Species: Skeleton
- Rank: Normal
- Facing: Front (default monster view)
- Frame: Idle Frame A only (base pose)
- Canonical design: Follow the approved Skeleton Species Reference v1.0 exactly
- Species Identity: Animated undead bone construct with exposed skeletal framework and upright humanoid form
- Species Anchor: Oversized skull above ribcage torso connected by visible spine, creating instantly recognizable humanoid skeleton silhouette
- Core Silhouette: Tall narrow upright bipedal bone framework with clear separation between skull, ribcage torso, lower body, vertical spine, segmented limbs with simplified joint indications, controlled negative space, thin angular profile
- Body Proportions: Medium visual mass, skull as significant upper portion, ribcage torso as central mass, elongated limbs with readable segmentation, stable base with readable skeletal feet, consistent gameplay anchor
- Face and Eye Placement: Forward-oriented skull with prominent eye sockets as primary focal point in upper skull, basic jaw structure
- Material Map: Hard bone material on skull, ribcage, spine, pelvis, limbs; eyes as accent area
- Mandatory Visual Traits: Bone framework with skull, ribcage, spine, limbs; visible eye sockets; segmented limb structure; front-facing; strong readable silhouette
- Do-Not-Change Traits: Skull and ribcage as core identity; tall narrow bipedal framework; front-facing default; bone material dominance
- Forbidden: Non-bone materials on core form, excessive detail or noise, changes to species anchor or proportions, inconsistent lighting, high-saturation or neon tones, overly merged forms

ART RULES (Art Bible v0.1.1 mandatory - highest priority)
- Exactly 48 × 48 pixels canvas
- Fully transparent background with binary alpha only (0 or 255)
- True pixel art with no anti-aliasing, no soft edges, no gradients
- 1 px outer outline (deep or warm outline color)
- 2–4 discrete shading levels per material using flat clusters
- Fixed top-left lighting: lightest values on top/left surfaces, darkest on bottom/right and recesses; no rim lighting, no reversed lighting
- Low to medium saturation, limited retro RPG palette
- Primary colors from provisional bone family: Bone Shadow #756A58, Bone Mid #A89779, Bone Light #C4B99B plus appropriate outline and minimal accents for eyes only
- Total colors limited (normal monster: 6–10 including outline)
- Strong readable silhouette that remains recognizable when flattened to one dark color
- Centered balanced composition with stable ground contact point
- No weapons, accessories, armour, or additional elements (normal rank, none explicitly allowed)
- No background, floor tile, cast shadow, text, watermark, frame, or extra elements
- No redesign, no personality overrides, no modern gloss, no photorealism, no neon, no soft glow, no excessive detail

OUTPUT
Return only the single clean 48×48 PNG sprite. No explanations, no multiple versions, no sprite sheet, no animation frames.

