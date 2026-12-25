# Changelog

Silica UI is developed by Deep Banerjee.

## Unreleased

- The demo opens with the Caustics scene. `c-silica-backdrop` still starts with Lattice.

## 1.2.0 (2026-12-24)

Package version `04tdM000000hqHtQAI`. All 66 components were used in pages built on real Salesforce records in a
scratch org: a store, a service desk, a sales page, an industry page and a Screen Flow, on desktop
and phone widths. These are the problems that turned up, all fixed. Nothing was removed or renamed.

Data table

- Columns can follow a relationship, such as `fieldName: 'Account.Name'`. They were blank before.
- New column types: `percent-fixed` for Salesforce percent fields (25 shows as 25%) and `datetime`.
- New `clickable-rows`: rows can be reached with the keyboard, and Enter or Space fires `rowclick`.
- Inside a grid or flex layout, a wide table no longer stretches the page; it turns into cards.
- Long unbroken text wraps in the card view.

Dialogs, panels and forms

- Dropdowns and date pickers inside a `c-silica-panel` or a `c-silica-modal` are no longer cut off at
  the edge. A dialog that is long enough to scroll, and panels with `padding="none"`, still clip.
- Inputs, the search bar and the segmented control have a fine outline, so they can be seen on
  white, for example inside `lightning-modal`. `--silica-field-line` sets its colour on inputs and
  the search bar.
- `c-silica-input` shows values from Salesforce Time fields, and dates that come with a time.

Commerce

- Product card, gallery and cart line show a placeholder when a product has no image or its link is
  dead. The gallery leaves such images out.
- The cart line adapts to the space it has, so the total no longer runs into the quantity.
- The marquee and the search bar no longer push a page wider than the screen.

Industry

- `c-silica-dose-day` reads Salesforce Time fields; they showed as 0:00.
- `c-silica-flight-planner` lists flights without dates instead of leaving them out.

Also new

- An example, `examples/main/default/lwc/opportunityDesk`: standard LWC and Silica in one component.
  Its Liquid / Frost switch is off unless an admin turns it on.
- `org-tests/`: the pages and browser tests described above.

## 1.1.0 (2026-12-23)

Package version `04tdM000000hSXJQA2`. 66 components, up from 14. Before you upgrade from 1.0.0:

- A `c-silica-backdrop` with no `preset` now shows a quiet scene instead of Aurora. Set
  `preset="aurora"` to keep it.
- Tinted glass on a dark background needs `tone="dark"` for white text.
- The Frost dark look and the Sunset, Graphite and Dusk wallpapers are gone; pages that
  name them show the closest one left.

Everything that changed:

- Data table stays quick with large data: sorting, paging and selecting in 10,000 rows takes
  about 35 ms instead of 1.2 s. For more than that, use `external-sort` and send one page.
- Flight planner, bundle builder and degree map no longer slow down with the square of the
  data, and hand back number ids as numbers.
- Hidden surfaces share one check a second instead of running a timer each.
- Carousel autoplay starts when its slides arrive after the first render.
- Stat and vitals trend lines accept lists of any length.
- Security: key reveal hides the value again when it is removed from the page or moved.
- Security: over-long style values are refused at once instead of freezing the page.
- Names such as "constructor" in data are treated as plain text.
- `npm run test:stress` checks scale, leaks and hostile input.
- One background at a time. `c-silica-backdrop` now shows a quiet animated scene (`scene`,
  lattice by default, in ice colours). Setting `preset` or `image-url` shows that wallpaper
  and turns the scene off. A backdrop with neither used to show Aurora; set
  `preset="aurora"` to keep it.
- Scene: ice is the default palette, and `ambient` is a slow, faint version for whole pages.
- Demo: a scene picker replaces the wallpaper picker, which `show-wallpaper` brings back.
- Tinted glass with `tone="light"` has dark text, so it reads on pale backgrounds. On dark
  backgrounds set `tone="dark"` for white text.
- Explore has a Scene example page: help site, service desk, sales and membership layouts.
- Scene: Caustics is smooth at large sizes instead of blocky.
- Scene: `disable-veil` drops the shade behind content that has its own panels.
- A light Frost area nested in a dark one no longer keeps the dark accent and error colours.
- Key reveal moves its buttons below the value on narrow screens instead of splitting it.
- Backdrop photos stay sharp on long pages: the photo is at most one screen tall and stays
  in place while content scrolls over it.
- Removed the Frost dark look and the Sunset, Graphite and Dusk wallpapers. Pages that still
  name them show Frost, Aurora (Sunset) or Photo (Graphite, Dusk) instead.
- 20 components for B2B and B2C commerce and Experience Cloud: product card, product
  gallery, price, tier pricing, quantity stepper, variant picker, rating, stock status,
  cart item, order summary, checkout steps, option cards, order timeline, quick order,
  search bar, facet filter, carousel, accordion, toast, stat.
- Effects: lettering, scene backgrounds, marquee, reveal, hover, three galleries, action and
  hold buttons, liquid drag list, loaders, banner, payment card, scratch card, key reveal,
  ghost input, context meter.
- Screen Flow: choice, scale, signature and navigation.
- Service, Sales, Revenue, Health, Education and Media clouds: SLA timer, case thread, deal
  path, forecast prism, bundle builder, discount guard, vitals, dose day, degree map, flight
  planner.
- Toast: entrance effects, a busy state and `update()`.
- Backdrop: focusing something far down a long page no longer shifts the content.
- Demo: Explore, a searchable gallery of every component by use case and cloud, with
  live examples and code to copy, plus full-page Catalog, Orders and Site examples.
- Modal: denser panel, so its text stays readable over busy pages.
- Checkbox and radio group: visible outline on light surfaces.
- Product gallery: no longer covers the page in Lightning (class name clash).
- Tab bar: tighter tabs on phones, keeps the selected tab in view, and a lighter selected
  colour on dark glass.

## 1.0.0 (2026-12-22)

First public release. Package version ID `04tdM000000hQC9QAM`.

- 14 components: theme, backdrop, panel, button, toggle, segmented control, tab bar,
  modal, slider, input, checkbox, radio group, paginator, data table.
- Looks: Liquid, Frost, Frost dark, with a `tone` for light or dark backgrounds.
- Wallpapers: Aurora, Sunset, Ocean, Graphite, Dusk and Photo (bring your own image).
- Responsive layouts: card view for the data table, compact paginator, scrolling
  segmented control and tab bar, bottom-sheet modal, 44px touch targets.
- Demo gallery component, Silica Demo tab and Silica Demo Access permission set.
