**Skeleton Species Reference v1.0**

**Document Status**: Approved  
**Version**: 1.0  
**Based on**: Pixel Tower Art Bible v0.1.1 + three approved visual reference assets (general style diagrams)  
**Purpose**: Define shared visual identity for all Skeleton variants to ensure consistency, readability, and maintainability across future sprite production.

### Species Identity
Skeletons are animated undead bone constructs recognised by their exposed skeletal framework and upright humanoid form. They are immediately recognizable as skeletal humanoids at native scale while obeying all Art Bible rules for pixel clarity and strategic readability.

### Species Anchor
An oversized skull above a ribcage torso connected by a visible spine, creating an instantly recognizable humanoid skeleton silhouette even at native sprite resolution.

### 1. Core Silhouette
- Tall, narrow, upright bipedal bone framework.
- Clear separation between skull, ribcage torso, and lower body.
- Vertical spine element connecting major sections.
- Segmented limbs with simplified joint indications.
- Controlled negative space supporting overall readability.
- Thin, angular profile optimized for front-facing view.

### 2. Body Proportions
- Medium visual mass per Art Bible scale guidelines.
- Skull forms significant upper portion.
- Ribcage torso occupies central mass.
- Limbs elongated relative to torso with readable segmentation.
- Stable base with readable skeletal feet.
- Proportions maintain consistent gameplay anchor and front-facing default.

### 3. Face and Eye Placement
- Forward-oriented skull with prominent eye sockets as primary focal point.
- Eye sockets placed in upper skull for immediate recognition.
- Basic jaw structure (position per hierarchy rules).

### 4. Surface and Material Appearance
- Hard bone material across all visible areas.
- Clean surfaces with minimal texture.
- Sharp bone edges where they support silhouette clarity.
- Simplified forms prioritizing pixel readability over fine detail.

### 5. Lighting and Shading Interpretation
- Fixed top-left global light direction (Art Bible mandatory).
- Lightest values on top/left surfaces.
- Darker values in recesses and bottom/right areas.
- 2–4 discrete shading levels per material.
- Shading reinforces form and major separations without soft gradients.

### 6. Approved Palette Behaviour
- Primary use of bone color family from provisional palette (Bone Shadow, Bone Mid, Bone Light).
- Outline follows Art Bible defaults (deep/warm).
- Limited shading within bone tones.
- Focal accents (e.g., eyes) use controlled species or gameplay colors.
- Low saturation overall; base colors preserved across variants.

### 7. Mandatory Visual Traits
- Bone framework construction with skull, ribcage, spine, and limbs.
- Visible eye sockets.
- Segmented limb structure.
- Front-facing default orientation.
- Strong readable silhouette per Art Bible.

### Material Map
**Primary Material**
- Skull
- Rib Cage
- Spine
- Pelvis
- Limbs

**Accent Material**
- Eyes

**Optional Material**
- Weapon
- Small armour pieces

### 8. Optional Variation Traits
- Controlled surface damage (chips, cracks).
- Minor shape adjustments within readability limits.
- Small additional elements in approved zones.

### Variant Zones
- Eyes and eye sockets.
- Surface cracks or damage.
- Small accents or attachments that do not obscure core silhouette.

### 9. Forbidden Design Choices
- Non-bone materials on core form.
- Excessive detail or noise reducing clarity at native size.
- Changes to species anchor or core proportions.
- Inconsistent lighting direction.
- High-saturation or neon dominant tones.
- Overly merged forms that weaken recognition.

### Do-Not-Change Traits
- Skull and ribcage as core identity elements.
- Overall tall narrow bipedal framework.
- Front-facing default.
- Bone material dominance.

### 10. Rules for Normal, Elite, and Boss Skeleton Variants
- **Normal**: 
  - Clean bone presentation.
  - Minimal accents. 
  - Standard focal points. 
  - Designed for repetition.
- **Elite**: 
  - 1–2 added rank features (e.g., damage, sharper elements, accent material). 
  - Retains full species anchor.
- **Boss**: 
  - Increased visual mass.
  - Multiple shape groups.
  - Signature focal element while preserving core identity and Art Bible hierarchy. 
  - Increase visual authority through larger primary shapes rather than additional fine detail.

### Animation Priorities
- Small 1 px idle movements such as slight jaw movement, head sway, or subtle body settling, following Art Bible idle animation rules.
- Preserve exact species design, proportions, palette, and lighting between frames.
- Anchor and silhouette locked.

### Recognition Priorities
1. Skull
2. Rib cage
3. Spine
4. Limbs
5. Eyes
6. Accessories
**Rule:** If production resolution requires simplification, preserve higher-priority elements before lower-priority elements.


### Production Requirements
- All sprites must follow Art Bible 48×48 canvas, binary alpha, no anti-aliasing, 1 px outline, and other technical specifications.
- Species rules apply on top of universal Art Bible requirements.
- If anatomical accuracy conflicts with pixel readability, pixel readability always takes precedence.

---

**Identified Art Bible Ambiguities and Recommended Clarifications**

1. **Ambiguity**: No species-specific skeleton examples or detailed bone density/negative space guidelines beyond general principles and palette.  
   **Recommendation**: Future Art Bible update or additional reference images to define standard bone thickness and gap ranges for 48×48 readability.

2. **Ambiguity**: Default eye socket treatment and accent behavior for undead species not explicitly detailed.  
   **Recommendation**: Add guidance on focal accent colors or intensity for skeleton family in Art Bible or species template.

3. **Ambiguity**: Exact balance between controlled negative space and bone solidity for skeleton silhouettes.  
   **Recommendation**: Clarify minimum bone width and minimum gap size or provide example in future species lineup testing.

4. **Ambiguity**: Precise simplification level for joints and feet in small sprites.  
   **Recommendation**: Expand Monster Design Rules with readability-first simplification examples.

