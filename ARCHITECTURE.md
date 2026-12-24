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
| `silicaTheme` | Switches everything inside to another look | `name` (liquid, frost), `tone` (dark, light), slot |
| `silicaBackdrop` | One background for the page, so glass has something to refract. A scene by default; a wallpaper turns the scene off | `scene` (tunnel, lattice, dunes, caustics, dust), `palette` (ice, night, ember), `preset` (aurora, ocean, photo), `image-url`, `min-height`, slot |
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
| `silicaDatatable` | Sortable, selectable, paginated table on a glass surface | `columns`, `data`, `key-field`, `selectable`, `clickable-rows`, `page-size`, `max-height`, `sorted-by`, `sorted-direction`, `external-sort`, `selected-row-keys`; `sort`, `rowselection`, `rowclick` |
| `silicaDemo` | Gallery with Overview, Forms, Data and Explore pages (App, Home, Record page, Tab) | – |

### Commerce and Experience Cloud components

All take `tone` (light, dark), except the carousel, whose caption is always dark.

| Component | Purpose | API |
|---|---|---|
| `silicaProductCard` | Product tile with price, rating, stock and add to cart | `product` {id, name, sku, imageUrl, url, price, listPrice, currencyCode, unit, rating, reviewCount, badge, stock, min, max, step}, `layout` (grid, list), `show-quantity`, `show-save`, `saved`, `button-label`; `addtocart` → `{productId, quantity}`, `productclick` → `{productId}` (cancelable), `savetoggle` → `{productId, saved}` |
| `silicaProductGallery` | Product images with thumbnails, swipe and hover zoom | `images` [{url, alt}], `disable-zoom`; `imagechange` → `{index}` |
| `silicaPrice` | Price with list price, savings and unit | `price`, `list-price`, `currency-code`, `unit`, `label`, `show-savings`, `empty-text`, `size` (small, medium, large) |
| `silicaTierPricing` | Volume price breaks with a nudge to the next tier | `tiers` [{min, price}], `quantity`, `currency-code`, `unit`; `tierselect` → `{quantity}` |
| `silicaQuantityStepper` | Quantity that follows minimum, maximum and increment rules | `value`, `min`, `max`, `step`, `label`, `show-label`, `disabled`; `change` → `{value}` |
| `silicaVariantPicker` | Colour swatches and size buttons | `attributes` [{name, label, options: [{label, value, color, disabled}]}], `value`; `change` → `{name, value, selection, complete}` |
| `silicaRating` | Stars, read-only or editable | `value`, `count`, `max`, `editable`; `change` → `{value}` |
| `silicaStockStatus` | Availability with an optional level meter | `status` (in-stock, low, out, backorder) or `quantity`, `low-threshold`, `capacity`, `available-date`, `message` |
| `silicaCartItem` | Cart line with quantity, total and remove | `item`, `read-only`, `busy`; `quantitychange` → `{itemId, quantity}`, `itemremove` → `{itemId}` |
| `silicaOrderSummary` | Totals, promo codes, free-delivery progress, checkout button | `lines` [{label, value, type}], `total`, `currency-code`, `show-promo`, `promo-codes`, `promo-error`, `free-delivery-at`, `subtotal`, `button-label`, `button-disabled`, `note`, slot; `checkout`, `applypromo` → `{code}`, `removepromo` → `{code}` |
| `silicaCheckoutSteps` | Progress through a multi-step flow | `steps` [{label, value}], `value`, `locked`; `stepselect` → `{value}` |
| `silicaOptionCards` | Selectable cards for delivery, payment or addresses | `options` [{value, label, description, meta, badge, disabled}], `value`, `label`; `change` → `{value}` |
| `silicaOrderTimeline` | Order and shipment tracking | `events` [{id, label, description, timestamp, status}], status is done, current, upcoming or problem |
| `silicaQuickOrder` | Order by SKU, with paste from a spreadsheet | `errors` {sku: message}, `max-rows`, `busy`, `heading`, `button-label`; `quickorder` → `{items: [{sku, quantity}]}`; `clear()` |
| `silicaSearchBar` | Search field with suggestions | `value`, `suggestions` [{id, label, sublabel, imageUrl}], `loading`, `placeholder`; `termchange` → `{term}` (debounced), `search` → `{term}`, `suggestionselect` → `{id, label}`; `focus()` |
| `silicaFacetFilter` | Filter groups with counts and removable chips; folds away on phones | `facets` [{name, label, options: [{label, value, count}]}], `value`, `visible-count`; `change` → `{name, selection}` |
| `silicaCarousel` | Hero carousel with a glass caption | `slides` [{id, eyebrow, heading, text, imageUrl, buttonLabel, url}], `autoplay` (seconds), `height`; `slidechange` → `{index}`, `slideclick` → `{id}` (cancelable) |
| `silicaAccordion` | Expandable sections for FAQs and product details | `sections` [{id, label, content}], `open-sections`, `allow-multiple`; `sectiontoggle` → `{id, open, openSections}` |
| `silicaToast` | Stacked notifications with entrance effects and a busy state | `position`, `effect` (rise, condense, drop, unfold); `show({title, message, variant, duration, actionLabel})` returns an id (variant: success, error, warning, info, busy); `update(id, options)`; `dismiss(id)`; `toastaction` → `{id}`; `--silica-toast-offset` sets the distance from the edge |
| `silicaStat` | Headline number with count-up, change and trend line | `value`, `format` (number, currency, percent), `compact`, `change`, `change-label`, `lower-is-better`, `trend` |
| `silicaStoreDemo` | Demo only: the full-page Catalog, Orders and Site examples | – |
| `silicaSceneDemo` | Demo only: the Scene example page, with working components in whole layouts | – |

**Explore gallery:** `silicaExplore` lists what is in `silicaCatalog` and renders each one
with `silicaExample`. To add a component, add a catalog entry (use case, clouds, search
words, code) and a live example with the same id
(`silicaExampleMore` holds the effects, Flow and industry ones). The clouds are guidance on where a
component is typically useful, not a restriction.

- **Data in, events out:** nothing here calls Commerce APIs or calculates tax or totals.
  Map your wire adapter or Apex result to the shapes above and handle the events.
- **Small parts have no blur:** price, rating, stock, stepper, cart line and similar parts
  share `silicaControls` CSS and sit on a panel or card. Only outer surfaces use
  `backdrop-filter`.
- **Lightning Web Security:** `element.scrollTo({...})` throws there, so the carousel sets
  `scrollLeft` and leaves the smooth motion to CSS.
- **Unsafe values:** link URLs go through `safeHref` (http, https, mailto, tel and relative
  links only), swatch colours through `safeCssColor`.

### Effects, Screen Flow and industry components

All take `tone` (light, dark), except the hover and reveal wrappers, scene and payment card.
Most also take `label`, their visible heading or accessible name.

| Component | Purpose | API |
|---|---|---|
| `silicaLettering` | Headlines as vapor, cut mesh, folded ribbon or loose sand. Point at them. | `text`, `effect` (vapor, mesh, ribbon, sand), `size` |
| `silicaMarquee` | Drifting words or logos that change colour under a glass lens. | `items` (strings or {id, label, imageUrl}), `duration`, `reverse`, `hide-lens`, `label` |
| `silicaReveal` | Content clears, pours, unfolds or rises as you scroll to it. | `effect` (anneal, pour, facet, rise), `distance`, `replay`, slot; `play()` |
| `silicaHover` | Thaw, tilt, sheen or magnet: a pointer effect for any content. | `effect` (thaw, tilt, sheen, magnet), slot |
| `silicaScene` | Living backgrounds: neural tunnel, silica lattice, dunes, caustics and dust. | `preset` (tunnel, lattice, dunes, caustics, dust), `palette` (ice, night, ember), `min-height`, `disable-veil`, `ambient`, slot. Glass placed on night or ember needs `tone="dark"` |
| `silicaPaneGallery` | Accordion gallery whose panes swell towards the pointer. | `items` [{id, imageUrl, alt, heading, text}], `height`; `paneselect` |
| `silicaStrataGallery` | Scroll inside: passed slides press into layers of glass. | `items` (as above), `height`; `layerchange` → `{index}` |
| `silicaReedGallery` | Images change as reeds of fluted glass turn. | `items` (as above), `reeds`, `height`; `imagechange` → `{index}` |
| `silicaActionButton` | Click effects, plus busy, done and error states. | `label`, `effect` (ripple, shatter, pour, spark), `state` (empty, busy, done, error), `busy-label`, `done-label`, `error-label`, `primary`, `disabled`; `press` |
| `silicaHoldButton` | Hold to confirm, for actions that are hard to undo. | `label`, `done-label`, `seconds`, `variant` (danger, accent), `disabled`; `confirm`; `reset()` |
| `silicaLiquidList` | Drag to reorder; rows stretch and part like liquid. | `items` [{id, label, sublabel, meta}], `numbered`, `label`; `reorder` → `{ids, id, from, to}`. Arrow keys on the handle move a row |
| `silicaGhostInput` | Offers the rest of the sentence. Tab accepts it. | `phrases`, or `completion` from your own prompt or Apex; `value`, `rows`, `label`, `placeholder`; `draftchange` → `{value}`, `accept` → `{text, value}` |
| `silicaBanner` | Page-wide notices that share one strip. | `messages` [{id, variant, title, message, actionLabel, url, sticky}]; `bannerdismiss`, `banneraction` |
| `silicaLoader` | Hourglass, crystal, sift, ripple and anneal, with real progress. | `kind` (hourglass, crystal, sift, ripple, anneal), `label`, `hide-label`, `value` (0 to 100), `size` |
| `silicaPaymentCard` | Stored card that tilts, catches light and flips. Last four digits only. | `holder`, `last4`, `expiry`, `issuer`, `network`, `finish` (frost, obsidian, aurora, sandstone), `back-text`, `frozen` |
| `silicaScratchCard` | Scrape the frost away to reveal an offer. | `prompt`, `reveal-label`, `threshold`, `min-height`, slot; `reveal`; `reveal()`, `reset()` |
| `silicaKeyReveal` | Masked value that clears on request, then frosts over. | `label`, `value`, `keep`, `seconds`, `copyable`; `reveal`, `conceal` |
| `silicaContextMeter` | What is filling a limit, such as an AI agent’s context. | `segments` [{id, label, value, color}], `limit`, `unit`, `warn-at`, `label`; `segmentselect` |
| `silicaFlowChoice` | Choice cards, single or multiple, with Flow validation. | `label`, `options` (text collection of `Label \| description \| value`), `value` (joined with `;`), `multiple`, `required` |
| `silicaFlowScale` | Score from low to high, for satisfaction or likelihood. | `label`, `min`, `max`, `low-label`, `high-label`, `value`, `required` |
| `silicaFlowSignature` | Draw or type a signature; hands back an image and time. | `label`, `signer-name`, `required`; hands back `signature` (PNG data URL) and `signed-at` |
| `silicaFlowNav` | Progress with Back, Next and Finish. | `steps`, `current`, `next-label`, `back-label`, `finish-label` |
| `silicaSlaTimer` | Milestone countdown that warns, then shows how late it is. | `label`, `started-at`, `target-at`, `completed-at`, `warn-at`, `paused`; `warn`, `breach` |
| `silicaCaseThread` | One timeline across channels, with internal notes kept apart. | `messages` [{id, author, from, channel, timestamp, text, internal}], `read-only`; `reply` |
| `silicaDealPath` | Stages with exit criteria and a stall warning. | `stages` [{value, label, criteria: [{id, label, done}], typicalDays}], `value`, `days-in-stage`, `allow-skip`; `criterionchange` → `{stage, id, done}`, `advance` → `{to}` |
| `silicaForecastPrism` | Forecast against quota, split by certainty. | `quota`, `closed`, `commit`, `best`, `pipeline`, `currency-code`, `label` |
| `silicaDiscountGuard` | What a discount does to margin, and who must approve it. | `list-price`, `cost`, `max`, `levels` [{upTo, label}], `value`, `currency-code`; `discountchange` → `{discount, net, approver}` |
| `silicaBundleBuilder` | Configurator with requires, excludes and a live total. | `base-price`, `groups` [{id, label, min, max, options: [{id, label, description, price, requires, excludes}]}], `selection`, `currency-code`; `configchange` → `{selection, total, valid}` |
| `silicaVitals` | Readings against the reference range you supply. | `readings` [{id, label, value, unit, low, high, history, takenAt}] |
| `silicaDoseDay` | A day of medication to mark as taken. | `doses` [{id, time, name, amount, note, taken}], `now`, `read-only`; `dosechange` → `{id, taken}` |
| `silicaDegreeMap` | Courses by term. Pick one to light up its prerequisites. | `terms` [{id, label, courses: [{id, code, name, credits, status, requires}]}], `credits-required`; `courseselect` |
| `silicaFlightPlanner` | Campaign flights on a calendar, with delivery against pace. | `flights` [{id, label, channel, start, end, booked, delivered}], `today`; `flightselect` → `{id}` |

- **Canvas effects** (lettering, scene) run through `silicaMotion`. They stop when off screen
  or in a hidden tab, and draw one still frame under reduced motion.
- **Screen Flow components** are exposed to Flow Builder with their own properties and
  `validate()`. With `silicaFlowNav`, hide the standard footer and put it last on the screen.
- **Your rules, not ours:** ranges, approval levels, exit criteria and prerequisites come from
  you. Nothing here gives clinical, pricing or legal advice, and `silicaBundleBuilder` and
  `silicaDiscountGuard` must be checked again on the server before you save.
- **Sensitive values:** `silicaPaymentCard` only accepts the last four digits. `silicaKeyReveal`
  hides a value from view, but the value is still in the page, so only send it to people who
  may see it.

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

`tone` (dark by default) says what the glass sits on. The theme cannot see the
wallpaper's brightness, so the page sets it; the built-in presets aurora and
ocean are light, photo is dark. `frost-light` remains as an alias for
`frost` with `tone="light"`. Names retired after 1.0.0 map to the nearest one left:
`frost-dark` to `frost`, `sunset` to `aurora`, `graphite` and `dusk` to `photo`. Themes may also set `--silica-clear-tint`,
`--silica-clear-blur` and `--silica-tinted-tint` for the clear and tinted variants.

```html
<c-silica-theme name="frost" tone="dark">
    <c-silica-backdrop preset="photo"> … any glass components … </c-silica-backdrop>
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

## Backgrounds: one thing at a time

Silica UI aims for clean, clear and uncluttered, so a page has a single background and
everything else sits on it. `silicaBackdrop` enforces that:

- With no wallpaper set it shows a **scene** in `ambient` mode: a third of the normal speed,
  faint, ignoring the pointer. Ice is the default palette and suits `tone="light"`; night
  and ember need `tone="dark"` on the components.
- Setting `preset` or `image-url` shows that **wallpaper** and removes the scene.

Avoid putting a full-strength `silicaScene` on a page that already has a backdrop, except
in a contained banner. The demo hides the wallpaper picker; `show-wallpaper` on
`c-silica-demo` brings it back.

## Photo wallpapers

`preset="photo"` shows a photo instead of colour gradients. Which photo, in order:

1. `image-url` on the backdrop: any URL (a static resource, a Files download URL, a
   data URL). Use this to pick a photo per page or per user.
2. Otherwise the `silicaPhoto` static resource (`staticresources/silicaPhoto.jpg`),
   imported with `@salesforce/resourceUrl/silicaPhoto`. Replace that file (any JPEG or
   PNG; keep the name) to change the default photo org-wide without touching code.

The photo is at most one screen tall and sticks while the page scrolls, so long pages
don't enlarge it. An ancestor with `overflow: hidden` or `auto` that isn't the scroller
stops the sticking.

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
| `--silica-field-tint`, `--silica-field-tint-focus`, `--silica-field-line`, `--silica-field-radius` | | inputs |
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
  - `setPointerCapture` throws, so drags are followed from the window (`trackPointer` in
    `silicaMotion`).
  - A canvas gradient set as `fillStyle` is ignored, so gradients are drawn as thin bands.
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
      silicaDemo, silicaExplore, silicaCatalog, silicaExample,
      silicaDemoData, silicaStoreDemo, silicaSceneDemo, silicaControls, silicaMotion, silicaExampleMore, and the components
      listed above
  permissionsets/Silica_Demo_Access.permissionset-meta.xml
  tabs/Silica_Demo.tab-meta.xml
preview/      local LWC OSS harness (rollup), native + synthetic shadow pages
```
