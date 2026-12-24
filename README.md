# Silica UI

**Glass components for Salesforce Lightning.** Frosted, refracting Lightning Web
Components for forms, data, commerce, service, sales and Screen Flows. Free, open source,
and installable as an unlocked package.

Developed by **Deep Banerjee** ([@antimatter01](https://github.com/antimatter01)).

**[Documentation](https://antimatter01.github.io/silica-ui-lwc/)** ·
**[Live demo](https://antimatter01.github.io/silica-ui-lwc/demo/)** ·
**[Install](#install)**

[![Silica UI inside Salesforce, showing real opportunities](docs/assets/screenshots/salesforce-desk.jpg)](https://antimatter01.github.io/silica-ui-lwc/)

[Watch it working inside Salesforce](https://antimatter01.github.io/silica-ui-lwc/), then read the
[component behind it](examples/main/default/lwc/opportunityDesk), which uses a GraphQL wire, a
standard record form and Silica in one template.

| Frost | Frost, data table | On a phone |
|---|---|---|
| ![Frost look](docs/assets/screenshots/frost-forms.jpg) | ![Data table in the Frost look](docs/assets/screenshots/frost-datatable.jpg) | ![Data table as cards on a phone](docs/assets/screenshots/phone-datatable.jpg) |

## Features

- **Real glass:** frosted blur everywhere, plus edge refraction on Chrome and Edge.
- **Two looks:** Liquid and Frost, switched with one wrapper.
- **Built for Lightning:** synthetic shadow, Lightning Web Security, Experience Cloud, LWR.
- **Responsive:** tables become cards, paginators shrink, modals become bottom sheets.
- **Accessible:** native inputs, keyboard support, focus trapping, reduced-motion support.
- **No Apex, no data access, no outside calls.**

## Install

Silica UI 1.2.0 · package version ID `04tdM000000hqHtQAI`

- [Install in production or Developer Edition](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tdM000000hqHtQAI)
- [Install in a sandbox](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tdM000000hqHtQAI)

Or with the Salesforce CLI:

```bash
sf package install --package 04tdM000000hqHtQAI --target-org my-org --wait 10 --security-type AdminsOnly
```

The components need **no permissions**. The optional **Silica Demo Access** permission
set only shows the Silica Demo tab:

```bash
sf org assign permset --name Silica_Demo_Access --target-org my-org
```

Prefer source? `sf project deploy start --source-dir force-app --target-org my-org`.
The [install guide](https://antimatter01.github.io/silica-ui-lwc/#install) covers
everything: what gets installed, upgrading and uninstalling.

## Use

There's no namespace, so use the tags with the `c-` prefix inside your own LWC:

```html
<c-silica-theme name="frost" tone="light">
    <c-silica-backdrop>
        <c-silica-panel padding="large">
            <c-silica-input label="Email" type="email" required onchange={handleEmail}></c-silica-input>
            <c-silica-button label="Save" variant="prominent" onclick={handleSave}></c-silica-button>
        </c-silica-panel>

        <c-silica-datatable key-field="Id" columns={columns} data={rows}
                            selectable page-size="10"></c-silica-datatable>
    </c-silica-backdrop>
</c-silica-theme>
```

## Components

| Tag | What it is |
|---|---|
| `c-silica-theme` | Switches everything inside to Liquid or Frost |
| `c-silica-backdrop` | One background for the page: a quiet animated scene, or your own wallpaper or photo |
| `c-silica-panel` | Glass card |
| `c-silica-button` | Pill button |
| `c-silica-toggle` | Switch |
| `c-silica-segmented-control` | Options with a sliding thumb |
| `c-silica-tab-bar` | Floating tab bar |
| `c-silica-modal` | Dialog (bottom sheet on phones) |
| `c-silica-slider` | Range slider |
| `c-silica-input` | Text field or textarea with browser validation |
| `c-silica-checkbox` | Checkbox |
| `c-silica-radio-group` | Radio buttons |
| `c-silica-paginator` | Page numbers |
| `c-silica-datatable` | Sortable, selectable, paginated table |

**Commerce and Experience Cloud**

| Tag | What it is |
|---|---|
| `c-silica-product-card` | Product tile with price, rating, stock and add to cart |
| `c-silica-product-gallery` | Product images with thumbnails, swipe and hover zoom |
| `c-silica-price` | Price with list price, savings and unit |
| `c-silica-tier-pricing` | Volume price breaks with a nudge to the next tier |
| `c-silica-quantity-stepper` | Quantity that follows minimum, maximum and increment rules |
| `c-silica-variant-picker` | Colour swatches and size buttons |
| `c-silica-rating` | Stars, read-only or editable |
| `c-silica-stock-status` | Availability with an optional level meter |
| `c-silica-cart-item` | Cart line with quantity, total and remove |
| `c-silica-order-summary` | Totals, promo codes, free-delivery progress, checkout button |
| `c-silica-checkout-steps` | Progress through a multi-step flow |
| `c-silica-option-cards` | Selectable cards for delivery, payment or addresses |
| `c-silica-order-timeline` | Order and shipment tracking |
| `c-silica-quick-order` | Order by SKU, with paste from a spreadsheet |
| `c-silica-search-bar` | Search field with suggestions |
| `c-silica-facet-filter` | Filter groups with counts and removable chips; folds away on phones |
| `c-silica-carousel` | Hero carousel with a glass caption |
| `c-silica-accordion` | Expandable sections for FAQs and product details |
| `c-silica-toast` | Stacked notifications with entrance effects and a busy state |
| `c-silica-stat` | Headline number with count-up, change and trend line |

These components only display data and fire events. They make no commerce API calls, so
they work with B2B, D2C and custom carts. Their attributes and events are listed in
[ARCHITECTURE.md](ARCHITECTURE.md#commerce-and-experience-cloud-components).

**Effects, Screen Flows and industry clouds**

*Text and motion*

| Tag | What it is |
|---|---|
| `c-silica-lettering` | Headlines as vapor, cut mesh, folded ribbon or loose sand. Point at them. |
| `c-silica-marquee` | Drifting words or logos that change colour under a glass lens. |
| `c-silica-reveal` | Content clears, pours, unfolds or rises as you scroll to it. |
| `c-silica-hover` | Thaw, tilt, sheen or magnet: a pointer effect for any content. |

*Layout and theme*

| Tag | What it is |
|---|---|
| `c-silica-scene` | Living backgrounds: neural tunnel, silica lattice, dunes, caustics and dust. |

*Galleries*

| Tag | What it is |
|---|---|
| `c-silica-pane-gallery` | Accordion gallery whose panes swell towards the pointer. |
| `c-silica-strata-gallery` | Scroll inside: passed slides press into layers of glass. |
| `c-silica-reed-gallery` | Images change as reeds of fluted glass turn. |

*Forms and input*

| Tag | What it is |
|---|---|
| `c-silica-action-button` | Click effects, plus busy, done and error states. |
| `c-silica-hold-button` | Hold to confirm, for actions that are hard to undo. |
| `c-silica-liquid-list` | Drag to reorder; rows stretch and part like liquid. |
| `c-silica-ghost-input` | Offers the rest of the sentence. Tab accepts it. |

*Messages and dialogs*

| Tag | What it is |
|---|---|
| `c-silica-banner` | Page-wide notices that share one strip. |
| `c-silica-loader` | Hourglass, crystal, sift, ripple and anneal, with real progress. |

*Cards and rewards*

| Tag | What it is |
|---|---|
| `c-silica-payment-card` | Stored card that tilts, catches light and flips. Last four digits only. |
| `c-silica-scratch-card` | Scrape the frost away to reveal an offer. |

*Data and metrics*

| Tag | What it is |
|---|---|
| `c-silica-key-reveal` | Masked value that clears on request, then frosts over. |
| `c-silica-context-meter` | What is filling a limit, such as an AI agent’s context. |

*Screen Flows*

| Tag | What it is |
|---|---|
| `c-silica-flow-choice` | Choice cards, single or multiple, with Flow validation. |
| `c-silica-flow-scale` | Score from low to high, for satisfaction or likelihood. |
| `c-silica-flow-signature` | Draw or type a signature; hands back an image and time. |
| `c-silica-flow-nav` | Progress with Back, Next and Finish. |

*Case management*

| Tag | What it is |
|---|---|
| `c-silica-sla-timer` | Milestone countdown that warns, then shows how late it is. |
| `c-silica-case-thread` | One timeline across channels, with internal notes kept apart. |

*Selling and quoting*

| Tag | What it is |
|---|---|
| `c-silica-deal-path` | Stages with exit criteria and a stall warning. |
| `c-silica-forecast-prism` | Forecast against quota, split by certainty. |
| `c-silica-discount-guard` | What a discount does to margin, and who must approve it. |
| `c-silica-bundle-builder` | Configurator with requires, excludes and a live total. |

*Industry*

| Tag | What it is |
|---|---|
| `c-silica-vitals` | Readings against the reference range you supply. |
| `c-silica-dose-day` | A day of medication to mark as taken. |
| `c-silica-degree-map` | Courses by term. Pick one to light up its prerequisites. |
| `c-silica-flight-planner` | Campaign flights on a calendar, with delivery against pace. |

Their attributes and events are in
[ARCHITECTURE.md](ARCHITECTURE.md#effects-screen-flow-and-industry-components).

Every attribute is also in the
[component reference](https://antimatter01.github.io/silica-ui-lwc/#components).
How it works inside is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Browser support

Blur works in every modern browser. Edge refraction needs a Chromium browser (Chrome,
Edge, Brave, Arc); Safari and Firefox show plain frosted glass.

## Development

```bash
npm install
npm run preview            # components outside Salesforce at http://localhost:5178
npm run test:stress        # scale, leak and security checks; needs the preview running and Chrome
npm run site:demo          # rebuild the live demo in docs/demo
npm run site               # rebuild docs/index.html
npm run release:check      # every pre-requisite for a release
```

### Commit email check

`npm install` turns on git hooks that stop a commit or push whose author or committer email
isn't the one you chose for this clone. Set it once:

```bash
git config silica.email you@example.com
git config user.email you@example.com
```

`npm run release:check` checks the whole history the same way before anything else, then the
version numbers, known vulnerabilities and the stress and security tests.

## Licence

Silica UI is free under the [MIT licence](LICENSE), © Deep Banerjee. In plain words:

- **Free to use**, for personal and commercial work, including paid client projects and products.
- **Free to change and share.** Keep the copyright and licence notice with any copy.
- **No warranty, at your own risk.** It is provided "as is". If something breaks, the author is
  not liable for any damage or loss. Test it in a sandbox before you use it in production.

This is a summary; the [LICENSE](LICENSE) file is what applies.

Default photo by Pascal Debrunner on
[Unsplash](https://unsplash.com/photos/HUYPJupBvwE) (Unsplash License); see [NOTICE](NOTICE).

Silica UI is an independent project, not affiliated with Salesforce or Apple.
