# Silica UI

**Glass components for Salesforce Lightning.** Frosted, refracting Lightning Web
Components: panels, buttons, inputs, a data table, a modal and more. Free, open source,
and installable as an unlocked package.

Developed by **Deep Banerjee** ([@antimatter01](https://github.com/antimatter01)).

**[Documentation](https://antimatter01.github.io/silica-ui-lwc/)** ·
**[Live demo](https://antimatter01.github.io/silica-ui-lwc/demo/)** ·
**[Install](#install)**

![Silica UI components on the Aurora wallpaper](docs/assets/screenshots/liquid-aurora.jpg)

| Frost | Frost dark on a photo | On a phone |
|---|---|---|
| ![Frost look](docs/assets/screenshots/frost-dusk.jpg) | ![Frost dark look](docs/assets/screenshots/frost-dark-datatable.jpg) | ![Data table as cards on a phone](docs/assets/screenshots/mobile-datatable.jpg) |

## Features

- **Real glass:** frosted blur everywhere, plus edge refraction on Chrome and Edge.
- **Three looks:** Liquid, Frost and Frost dark, switched with one wrapper.
- **Built for Lightning:** synthetic shadow, Lightning Web Security, Experience Cloud, LWR.
- **Responsive:** tables become cards, paginators shrink, modals become bottom sheets.
- **Accessible:** native inputs, keyboard support, focus trapping, reduced-motion support.
- **No Apex, no data access, no outside calls.**

## Install

Silica UI 1.0.0 · package version ID `04tdM000000hQC9QAM`

- [Install in production or Developer Edition](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tdM000000hQC9QAM)
- [Install in a sandbox](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tdM000000hQC9QAM)

Or with the Salesforce CLI:

```bash
sf package install --package 04tdM000000hQC9QAM --target-org my-org --wait 10 --security-type AdminsOnly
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
    <c-silica-backdrop preset="aurora">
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
| `c-silica-theme` | Switches everything inside to Liquid, Frost or Frost dark |
| `c-silica-backdrop` | Colourful wallpaper or photo behind the glass |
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

Every attribute, event and method is in the
[component reference](https://antimatter01.github.io/silica-ui-lwc/#components).
How it works inside is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Browser support

Blur works in every modern browser. Edge refraction needs a Chromium browser (Chrome,
Edge, Brave, Arc); Safari and Firefox show plain frosted glass.

## Development

```bash
npm install
npm run preview            # components outside Salesforce at http://localhost:5178
npm run site:demo          # rebuild the live demo in docs/demo
npm run site               # rebuild docs/index.html
```

## Licence

[MIT](LICENSE) © Deep Banerjee. Default photo by Pascal Debrunner on
[Unsplash](https://unsplash.com/photos/HUYPJupBvwE) (Unsplash License).

Silica UI is an independent project, not affiliated with Salesforce or Apple.
