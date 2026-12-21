# Silica UI: architecture

A library of glass-style Lightning Web Components (frosted blur, rim highlight, and
real edge refraction on Chromium). It ships as an SFDX project, so you can deploy it
or package it as an unlocked package.

## Goals

1. **Works in Lightning Experience as it is today**: synthetic shadow, Lightning Web
   Security, and no `lightning-*` base components (so the same code also runs on LWC
   OSS / LWR).
2. **Degrades gracefully**:
   - Chromium: blur + liquid refraction
   - Safari / Firefox: blur only
   - no `backdrop-filter`, or "reduce transparency" turned on: solid tinted surface
3. **Themable from anywhere**: every visual knob is a CSS custom property with a
   default. Custom properties are inherited through shadow DOM, so you can set them on
   any ancestor (a page, a section, a single component).

## Layers

```
┌──────────────────────────── consumer page ────────────────────────────┐
│ <c-silica-backdrop>      gives the glass something colourful to refract │
│   <c-silica-panel> <c-silica-button> <c-silica-toggle> …   (components)   │
└───────────────────────────────────────────────────────────────────────┘
          │ @import 'c/silicaStyles'        │ extends SilicaSurface(LightningElement)
          ▼                                ▼
   silicaStyles (CSS-only module)      silicaUtils (JS module)
   • design tokens + defaults         • SilicaSurface mixin: builds one SVG filter per
   • .lg surface layer stack            surface, regenerates it on resize
   • fallbacks, a11y media queries    • lens displacement map (canvas → data URL, cached)
                                      • feature detection (Chromium, reduced transparency)
```

### The surface layer stack (every glass element)

```html
<div class="lg">                     <!-- shape, shadow, overflow clip -->
  <span class="lg-blur"></span>      <!-- backdrop-filter: blur + saturate (all browsers) -->
  <span class="lg-refract"></span>   <!-- backdrop-filter: url(#lens)  (Chromium only)  -->
  <span class="lg-tint"></span>      <!-- colour wash + pointer-follow glow          -->
  <span class="lg-rim"></span>       <!-- specular 1px gradient border (masked)      -->
  <div  class="lg-content">…</div>
</div>
```

Why separate layers instead of one `backdrop-filter`:

- **If the refraction filter fails, the blur survives.** If `url(#lens)` doesn't
  resolve (a browser difference, a shadow-DOM edge case), only the refract layer
  disappears and the blur still shows.
- **Nested glass keeps working.** No layer that has a `backdrop-filter` is an ancestor
  of the content, so glass nested inside glass (a button inside a panel) can still
  sample what's behind it.
- **No accidental backdrop roots.** The `.lg` container never uses `opacity`, `filter`,
  `mask` or `clip-path`. Any of those would cut nested glass off from the page behind.

### Liquid refraction

- `SilicaSurface` builds the `<svg><filter>` with `document.createElementNS` inside an
  `lwc:dom="manual"` container. Because the code picks the ids itself, LWC's template
  id-mangling can't break the `url(#id)` reference.
- **Filter:**
  1. `feImage` loads a *lens map*: a displacement map generated on a canvas from the
     surface's rounded-rect signed-distance field. Pixels in a bezel band near the
     edge are pushed inward along the edge normal. That band is what makes it look like
     a lens rather than a wobble.
  2. `feDisplacementMap` applies the map to the backdrop.
- **Caching:** maps are cached by `w×h×radius×bezel`. A `ResizeObserver` regenerates a
  map only when its surface changes size.
- **Chromium only:** enabled when `navigator.userAgentData` reports Chromium. Safari and
  Firefox parse `backdrop-filter: url()` but don't render it, so the layer stays off
  there.

## Components

| Component | Purpose | API |
|---|---|---|
| `silicaTheme` | Switches everything inside to another look | `name` (liquid, frost, frost-dark), `tone` (dark, light), slot |
| `silicaBackdrop` | Wallpaper so glass has something to refract on flat Salesforce pages | `preset` (aurora, sunset, ocean, graphite, dusk, photo), `image-url`, `min-height`, slot |
| `silicaPanel` | Base surface / card | `variant` (regular, clear, tinted), `tone` (light, dark), `padding`, `interactive`, `disable-liquid`, slot |
| `silicaButton` | Pill button with press squish | `label`, `variant` (glass, prominent), `size`, `disabled`, `type`, slot; native `click` |
| `silicaToggle` | Switch with a glass thumb | `checked`, `label`, `disabled`; `change` → `{checked}` |
| `silicaSegmentedControl` | Segments with a sliding glass thumb | `options` [{label, value}], `value`, `label`; `change` → `{value}` |
| `silicaTabBar` | Floating tab bar with a sliding lens | `items` [{label, value, icon}], `value`; `select` → `{value}` |
| `silicaModal` | Glass sheet with dimmed scrim, Esc / scrim to close | `open`, `heading`; `close` |
| `silicaSlider` | Range slider; the capsule thumb turns into a clear lens while dragged | `label`, `min`, `max`, `step`, `value`, `show-value`, `unit`, `disabled`; `change` → `{value}` |
| `silicaInput` | Text field or textarea on glass, browser validation | `label`, `type` (text, email, password, number, search, tel, url, date, time, textarea), `value`, `placeholder`, `required`, `pattern`, `min`, `max`, `field-level-help`, `message-when-invalid`; `change` → `{value}`; `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `focus()` |
| `silicaCheckbox` | Checkbox | `label`, `hide-label`, `checked`, `indeterminate`, `disabled`; `change` → `{checked}` |
| `silicaRadioGroup` | Radio buttons on native radios | `label`, `options` [{label, value, disabled}], `value`, `orientation`; `change` → `{value}` |
| `silicaPaginator` | Pages with a sliding glass lens, keeps a fixed width (1 … 4 5 6 … 24) | `total-items` + `page-size` or `total-pages`, `page`, `sibling-count`, `show-summary`; `pagechange` → `{page}` |
| `silicaDatatable` | Sortable, selectable, paginated table on a glass surface | `columns`, `data`, `key-field`, `selectable`, `page-size`, `max-height`, `sorted-by`, `sorted-direction`, `external-sort`, `selected-row-keys`; `sort`, `rowselection`, `rowclick` |
| `silicaDemo` | Gallery with Overview, Forms and Data pages (App, Home, Record page, Tab) | – |

**Datatable columns:** `{ label, fieldName, type, sortable, currencyCode, variants }`.
- `type`: text (default), number, currency, percent (0.25 shows as 25%), date, badge.
- `variants` (badge only) maps a value to neutral, success, warning, error or info.

**Cheap controls for repeated use:** checkboxes and radios use tint, rim and shadow but
no `backdrop-filter`. A datatable can render one per row, and dozens of backdrop
filters would make scrolling stutter. Table header cells use a plain tint for the same
reason; per-cell blur also showed seams between columns.

Global attributes (`class`, `style`, `aria-*`) behave as normal. Components set ARIA
roles themselves (`switch`, `tablist` / `tab`, `radiogroup` / `radio`, `dialog`).

## Looks (themes)

`c-silica-theme` restyles every glass component inside it purely by setting tokens
(custom properties inherit through shadow DOM), so components need no changes:

| `name` | Look | Use on |
|---|---|---|
| `liquid` (default) | Specular rim, pointer glow, refraction on Chromium | Colourful wallpapers |
| `frost` | Clean, flat frosted glass: hairline borders, no rim, no refraction, status dots on badges. Follows `tone`: light text and lavender accent when dark, dark text and indigo accent when light | Any wallpaper |
| `frost-dark` | Smoked frosted glass with light text; heavier smoke when `tone="light"` | Photos, and any wallpaper |

`tone` (dark by default) says what the glass sits on. The theme cannot see the
wallpaper's brightness, so the page sets it; the built-in presets aurora, sunset and
ocean are light, graphite, dusk and photo dark. `frost-light` remains as an alias for
`frost` with `tone="light"`. Themes may also set `--silica-clear-tint`,
`--silica-clear-blur` and `--silica-tinted-tint` for the clear and tinted variants.

```html
<c-silica-theme name="frost" tone="dark">
    <c-silica-backdrop preset="dusk"> … any glass components … </c-silica-backdrop>
</c-silica-theme>
```

A theme turns refraction off with `--silica-liquid: 0`. That is applied in CSS (the
refraction layer's opacity), so switching themes at runtime takes effect immediately
in both directions without re-rendering the components.

## Responsive behaviour

Every component works from a 320px phone up. Components react to **their own
width** where that matters (they often sit in narrow cards on wide screens), and to
the screen only for spacing:

| Component | Narrow behaviour |
|---|---|
| `silicaDatatable` | `layout="auto"` (default) turns rows into cards when the table is under 600px or its columns would not fit: one card per row with label/value lines, two columns of fields from 520px. A toolbar replaces the header: "Select all" plus a "Sort by" picker and a direction button. `layout="table"` or `"cards"` fixes one. |
| `silicaPaginator` | Measures itself: drops sibling pages first, then shows `4 / 24` between the arrows. Never overflows. |
| `silicaSegmentedControl`, `silicaTabBar` | Too many options for the width: the bar scrolls sideways (no truncated labels) and keeps the selected option in view. |
| `silicaModal` | Under 480px: a full-width bottom sheet that respects the iPhone home indicator. |
| `silicaBackdrop`, `silicaPanel` | Under 480px: less padding (backdrop 12px, panel 16px / 20px). |
| Inputs, toggles, checkboxes, radios, sliders, small buttons | On touch screens (`pointer: coarse`): 44px touch targets; text fields use 16px text so iOS Safari doesn't zoom on focus. |

Width is measured with `observeWidth()` in `silicaUtils`, a ResizeObserver that reads
`clientWidth` instead of the observer entry (Lightning Web Security wraps entry
targets; see above). Under LWS the observer's callbacks may not fire at all, so it
also listens for window resizes (phone rotation, browser resize).

## Photo wallpapers

`preset="photo"` shows a photo instead of colour gradients. Which photo, in order:

1. `image-url` on the backdrop: any URL (a static resource, a Files download URL, a
   data URL). Use this to pick a photo per page or per user.
2. Otherwise the `silicaPhoto` static resource (`staticresources/silicaPhoto.jpg`),
   imported with `@salesforce/resourceUrl/silicaPhoto`. Replace that file (any JPEG or
   PNG; keep the name) to change the default photo org-wide without touching code.

A dark scrim and vignette sit over any photo so text on glass stays readable. Images
from outside the org also need a CSP Trusted Site with img-src in Lightning.

The demo's "Choose your own photo…" button reads a local file in the browser, scales
it to at most 2400px on the long edge and passes it as a data URL to `image-url`.
Nothing is uploaded or stored.

Default photo: Pascal Debrunner on Unsplash, under the Unsplash License
(https://unsplash.com/photos/HUYPJupBvwE). The licence allows free commercial use
without attribution; the credit is kept here and in the resource's description.

The local preview mirrors this: a small rollup plugin turns
`@salesforce/resourceUrl/<name>` into `/resources/<name>`, and the preview server
serves those from `staticresources/`.

## Theming tokens

Set any of these on any ancestor element:

| Token | Default | |
|---|---|---|
| `--silica-blur` | `16px` | backdrop blur |
| `--silica-saturate` | `180%` | colour boost behind glass |
| `--silica-tint` | `rgba(255,255,255,.14)` | fill |
| `--silica-rim` | `rgba(255,255,255,.65)` | specular edge strength |
| `--silica-radius` | `24px` | panel radius (buttons and controls are pills) |
| `--silica-refraction` | `48` | displacement scale in px (0 = off) |
| `--silica-bezel` | `22px` | width of the refracting edge band |
| `--silica-shadow` | soft drop shadow | |
| `--silica-text` | `#0b0b0f` (light), `#fff` (dark) | |
| `--silica-accent` | `#0a84ff` | prominent buttons, toggle on |
| `--silica-font` | system UI stack | |
| `--silica-liquid` | `1` | `0` turns refraction off everywhere inside |
| `--silica-rim-opacity` | `1` | `0` removes the specular rim |
| `--silica-border` | transparent | hairline border on every surface |
| `--silica-glow` | white 35% | pointer-follow highlight |
| `--silica-on-accent` | `#fff` | text and ticks on accent fills |
| `--silica-field-tint`, `--silica-field-tint-focus`, `--silica-field-radius` | | inputs |
| `--silica-thumb-tint`, `--silica-knob-tint` | | sliding thumbs; toggle and slider knobs |
| `--silica-control-track`, `--silica-control-fill`, `--silica-control-border` | | tracks, checkbox and radio boxes |
| `--silica-table-head`, `--silica-table-line`, `--silica-table-hover` | | datatable |
| `--silica-badge-text`, `--silica-badge-bg`, `--silica-badge-border`, `--silica-badge-dot` | | datatable badges (`--silica-badge-dot: block` shows a status dot) |
| `--silica-error` | red | validation messages |

## Compatibility

- **Synthetic shadow (Lightning Experience today):** no `::part`, no `:host-context`, no
  styling of slotted content. The API is custom properties plus `@api` props only.
- **Native shadow / LWR:** same code. The `preview/` harness builds both modes.
- **Lightning Web Security:** components only touch their own template, plus
  `document.createElementNS` and `canvas`, which LWS allows. Found while testing in a
  real org:
  - LWS can hide `navigator.userAgentData`, so Chromium detection falls back to the
    user-agent string.
  - `ResizeObserver` callbacks don't reliably match our nodes, so every surface is
    re-checked on each render, and zero-size surfaces (hidden tabs, a closed modal's
    slot) are re-checked until they have a size.
- **CSP:** no external assets. The lens map is a `data:` image, which Lightning's
  `img-src` CSP allows. The font is the system stack, so no Apple fonts are bundled.

## Accessibility

- **Reduce transparency** (`prefers-reduced-transparency`): blur and refraction turn
  off and the tint becomes near-opaque.
- **Reduce motion** (`prefers-reduced-motion`): transitions and squish animations are
  turned off.
- **Windows High Contrast** (`forced-colors`): solid system colours and real borders.
- **Keyboard:**
  - Segmented control and tab bar: arrow keys, roving tabindex.
  - Modal: focus trap, Esc to close, and focus returns to where it was when the modal
    closes.

## Repo layout

```
force-app/main/default/
  lwc/silicaStyles, silicaUtils, silicaTheme, silicaBackdrop, silicaPanel, silicaButton,
      silicaToggle, silicaSegmentedControl, silicaTabBar, silicaModal, silicaSlider,
      silicaInput, silicaCheckbox, silicaRadioGroup, silicaPaginator, silicaDatatable,
      silicaDemo
  permissionsets/Silica_Demo_Access.permissionset-meta.xml
  tabs/Silica_Demo.tab-meta.xml
preview/      local LWC OSS harness (rollup), native + synthetic shadow pages
```
