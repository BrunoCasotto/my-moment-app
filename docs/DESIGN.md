# Design System Specification: The Digital Curator

## 1. Overview & Creative North Star
The "Creative North Star" for this design system is **The Digital Curator**. 

Traditional photo organizers often feel like cluttered file explorers—rigid, cold, and utilitarian. This design system rejects that "utility-first" trap. Instead, it treats every user’s photo library like a high-end editorial gallery. By leveraging a sophisticated interpretation of Google’s iconic primary palette, we create a "Soft-Material" aesthetic: an environment that feels as structured as Material Design but as breathable as a luxury magazine.

The goal is to move away from "the grid" and toward "the canvas." We achieve this through:
*   **Intentional Asymmetry:** Breaking the horizontal plane with staggered image clusters.
*   **Tonal Architecture:** Defining space through subtle shifts in surface color rather than lines.
*   **Editorial Scaling:** Using dramatic contrasts between `display` typography and functional `label` text to create a clear sense of narrative.

---

## 2. Colors & Surface Strategy
This system utilizes a "Google-inspired" palette but elevates it through Material 3 tonal logic. We move beyond flat primary colors into a world of "containers" and "on-color" pairings.

### The "No-Line" Rule
**Designers are strictly prohibited from using 1px solid borders to section content.** 
Boundaries must be defined through background color shifts. To separate a sidebar from a main gallery, place a `surface-container-low` panel against a `surface` background. If an element needs to stand out, use a tonal shift, not a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the following hierarchy to "stack" importance:
1.  **Base Layer:** `surface` (#f5f6f7) - The main canvas.
2.  **Structural Sections:** `surface-container-low` (#eff1f2) - For sidebars or navigation rails.
3.  **Floating Elements/Cards:** `surface-container-lowest` (#ffffff) - To make content "pop" against the canvas.
4.  **Interaction Layers:** `surface-container-high` (#e0e3e4) - For hover states or active selection zones.

### The "Glass & Gradient" Rule
To add visual "soul," avoid flat blue/green buttons. 
*   **CTAs:** Use a subtle linear gradient from `primary` (#0058bc) to `primary-container` (#6d9fff) at a 135-degree angle.
*   **Floating Navigation:** Use `surface-container-lowest` with an 80% opacity and a `24px` backdrop-blur to create a "frosted glass" effect. This ensures the colors of the photos bleed through the UI, making the app feel alive.

---

## 3. Typography
We utilize a pairing of **Plus Jakarta Sans** for expressive moments and **Inter** for functional clarity.

*   **Display & Headlines (Plus Jakarta Sans):** These are your "Editorial Voices." Use `display-lg` and `headline-md` with tight letter-spacing (-0.02em) to create an authoritative, premium feel for album titles and date headers.
*   **Body & Labels (Inter):** These are your "Functional Voices." Use `body-md` for metadata and `label-sm` for technical specs (ISO, Aperture). Labels should always use the `on-surface-variant` (#595c5d) token to recede visually, ensuring the photos remain the focus.

---

## 4. Elevation & Depth: Tonal Layering
In this design system, shadows are a last resort, and lines are forbidden. Depth is achieved through the **Layering Principle**.

*   **Ambient Shadows:** When a floating action button or a modal requires a shadow, it must use the `on-surface` color at 4% opacity with a `32px` blur and `8px` Y-offset. It should feel like a soft glow of light, not a dark smudge.
*   **The "Ghost Border" Fallback:** If a layout requires a boundary for accessibility (e.g., in Dark Mode), use the `outline-variant` (#abadae) at **15% opacity**. It should be felt, not seen.
*   **Interaction Feedback:** Use `surface-tint` (#0058bc) at a very low opacity (8%) as an overlay for hover states on image thumbnails, rather than adding a stroke.

---

## 5. Components

### Cards & Photo Thumbnails
*   **Rule:** Forbid divider lines. 
*   **Style:** Use `roundedness-md` (0.75rem) for thumbnails. Metadata (Date/Location) should sit directly below the image using `label-md` with `16px` of vertical breathing room.
*   **Grouping:** Separate "Days" or "Months" using `24px` of vertical white space from the spacing scale, never a horizontal rule.

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), white text, `full` roundedness.
*   **Secondary:** `surface-container-highest` background with `on-surface` text. No border.
*   **Tertiary:** Transparent background with `primary` text. Use for low-emphasis actions like "Cancel."

### Filter Chips
*   **Unselected:** `surface-container-low` background, no border.
*   **Selected:** `secondary-container` (#86f898) background with `on-secondary-container` (#005d25) text. This "Google Green" provides a high-confidence "active" state.

### Input Fields (Search)
*   **Style:** Use a "Pill" shape (`full` roundedness).
*   **Color:** `surface-container-lowest` background. 
*   **Focus:** Instead of a heavy border, use a `2px` outer "halo" of `primary` at 20% opacity.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical margins. If the left margin is `48px`, try a `64px` right margin for the main gallery to create an editorial flow.
*   **Do** use `tertiary` (#b41a14) for destructive actions (Delete) but keep it contained within small components like icon buttons to avoid "color bleeding."
*   **Do** ensure Light/Dark mode transitions utilize the `surface` and `inverse-surface` tokens accurately to maintain the "frosted glass" contrast.

### Don't:
*   **Don't** use 100% black. Use `on-background` (#2c2f30) for text to maintain a premium, softer contrast.
*   **Don't** use standard Material "Shadow 2dp." Always use the custom Ambient Shadow specification.
*   **Don't** cram information. If a photo card feels busy, increase the white space—never decrease the font size below `label-sm`.