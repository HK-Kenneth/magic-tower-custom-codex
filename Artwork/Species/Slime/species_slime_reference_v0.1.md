```markdown
# Slime Species Reference v0.1

**Pixel Tower / Magic Tower Codex**  
**Version 0.1 · Species Approved**  
**Canonical file location:** `Artwork/Monsters/Slime/species_slime_reference_v01.md`

**Document status:** Species Approved

---

### Identity Header
- **Species name:** Slime  
- **Species ID:** slime  
- **Primary production variant:** Moss  
- **Rank:** Normal  
- **Gameplay tier:** Early  
- **Gameplay role:** Common stationary tactical obstacle  
- **Core concept:** A compact moss-green gel creature that functions as the tower’s simplest recognizable monster family.  
- **Approval state:** Species approved  
- **Approved reference sprite:** Pending  

---

### Required Species Reference Fields

**Gameplay role**  
Common stationary tactical obstacle. Serves as the foundational enemy type for teaching basic combat arithmetic, route planning, and resource management in early floors.

**Core concept**  
A compact moss-green gel creature that functions as the tower’s simplest recognizable monster family.

**Species anchor**  
The identity-critical combination is a rounded unified blob body, stable flattened base, and two clearly separated front-facing eyes. This trio must remain instantly recognizable across all ranks and variants.

**Body construction**  
Unified amorphous blob mass. Broad rounded top with a gentle taper or straight sides leading to a slightly flattened base. No distinct head/torso separation. Compact proportions optimized for 48×48 readability.

**Face language**  
Two symmetrical eyes placed high on the body (roughly upper third). Simple oval or rounded-rectangular shape. Neutral alert expression by default. Eyes serve as the primary focal point.

**Silhouette rules**  
- Dominant compact rounded form.  
- Stable flattened base for ground contact.  
- Clear separation between body mass and eyes.  
- Forbidden overlaps or internal holes that break the outer contour.  
- Must pass flat-color silhouette test as a slime.

**Material map**  
- Primary body: gel-like slime mass.  
- Surface: subtle internal highlight clusters implying volume.  
- Eyes: high-contrast dark with specular accent.  
- Outline: consistent 1 px contour.

**Base palette**  
**Candidate palette — Moss Slime (pending base-sprite and in-game testing)**

| Role                  | Hex      | Description                  |
|-----------------------|----------|------------------------------|
| Deep Outline          | #252522 | Outer contour                |
| Body Shadow           | #3F5144 | Lower-right planes           |
| Body Midtone          | #596A55 | Main body fill               |
| Body Highlight        | #77816A | Upper-left planes            |
| Eye Dark              | #2C2C2C | Pupil/base eye               |
| Eye Specular          | #A8B5A0 | Tiny upper-left highlight    |
| Surface Accent        | #4A5F4A | Subtle internal bubbles      |

Total colors: 7 (including outline). Low saturation, retro RPG compliant.

**Hierarchy plan**  
- **Normal:** Simple rounded form, minimal internal detail.  
- **Elite:** Slightly broader mass, additional surface detail or minor protrusions, upgraded accents.  
- **Boss:** Larger scale (near canvas limits), prominent focal feature (e.g., larger core or crystalline growth), controlled complexity while preserving species anchor.

**Variant zones**  
- Internal highlight/bubble clusters.  
- Eye color and specular.  
- Surface edge accents or small drips.  
- Hard-edged internal core or luminous accent clusters; no glow halo, bloom, gradient, or partial alpha.  
Changes must stay within Art Bible Variant Rules (Light: 5–15%, Moderate: 15–30%, Strong: 30–40% of visible pixels). More than 40% change requires explicit approval and is likely a new species.

**Animation candidates**  
- Gentle pulsing/breathing (1 px vertical compression or expansion of body mass).  
- Subtle surface ripple (small highlight cluster shift).  
- All animation must preserve species anchor, ground contact, palette, and lighting.

**Do-not-change list**  
- Rounded unified blob body shape.  
- Stable flattened base and ground anchor.  
- Two clearly separated front-facing eyes (placement and separation).  
- Top-left lighting direction.  
- 1 px outline behavior.  
- Core species identity across ranks and variants.

**Negative cues**  
- Sharp spikes, teeth, limbs, or aggressive features on base form.  
- Neon colors or high saturation.  
- Photographic gradients or soft airbrushing.  
- Human-like facial features.  
- Anti-aliasing or partial alpha.  
- Any drift from front-facing default.

**Approved reference sprite**  
Pending base Frame A generation and Gate B / Gate C approval.

---

### Additional Production Notes

**Transparency**  
Production sprites are visually opaque. Gel translucency is implied strictly through hard-edged pixel clusters and internal highlights. Every visible pixel uses alpha 255; unused pixels use alpha 0.

**Identity and gameplay anchor rules**  
* All Slime ranks and variants must preserve the approved species identity anchor: the rounded unified blob body, stable flattened base, and two clearly separated front-facing eyes.  

* All ground-based Slime sprites and animation frames must preserve the approved gameplay anchor and ground-contact baseline once established.  

* Rank progression may change height, width, visual mass, and approved silhouette features, but must not change the species identity anchor.  

* The project-wide exact gameplay-anchor and baseline coordinates remain provisional until the first Slime + Skeleton + NPC + Player lineup test.

**Canonical base asset naming**  
Moss is the canonical base colorway for the Slime species. Because it defines the unmodified production base, its Frame A filename uses the base-monster pattern:  
`Artwork/Monsters/Slime/Base/monster_slime_normal_idle_a.png`  
Named elemental or faction derivatives use the variant filename pattern.

---

### Art Director Review Checklist

- [x] Species anchor clearly defined and testable  
- [x] All required Section 14 fields explicitly present  
- [x] Palette table proposed with roles and hex values (candidate status noted)  
- [x] Hierarchy plan distinguishes Normal/Elite/Boss without mixing with variants or tiers  
- [x] Transparency and anchor rules clarified  
- [x] Variant strength references Art Bible ranges exactly  
- [x] Negative cues and do-not-change list complete  
- [x] Document follows production workflow and file location  
- [x] No claims of prior approval for reference sprite or base assets  
- [x] Species specification approved for base Frame A generation

**Species Approved — Ready for base Frame A generation. The reference sprite remains pending Gate B and Gate C review.**
```