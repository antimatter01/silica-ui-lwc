/**
 * What the Explore gallery lists. To add a component: add an entry here and a live
 * example with the same id in silicaExample or silicaExampleMore. `clouds` says where it is typically useful;
 * every component works anywhere Lightning Web Components do.
 */
export const CLOUDS = [
    { value: 'b2b', label: 'B2B Commerce' },
    { value: 'd2c', label: 'D2C Commerce' },
    { value: 'experience', label: 'Experience Cloud' },
    { value: 'sales', label: 'Sales Cloud' },
    { value: 'service', label: 'Service Cloud' },
    { value: 'revenue', label: 'Revenue Cloud and CPQ' },
    { value: 'health', label: 'Health Cloud' },
    { value: 'education', label: 'Education Cloud' },
    { value: 'media', label: 'Media Cloud' }
];
const ALL = CLOUDS.map((c) => c.value);

export const CATALOG = [
    {
        id: 'theme',
        title: 'Theme',
        useCase: 'Layout and theme',
        clouds: ALL,
        summary: 'Switches everything inside it to another look.',
        keywords: 'look frost liquid style',
        code: '<c-silica-theme name="frost">\n    <!-- Silica components -->\n</c-silica-theme>'
    },
    {
        id: 'backdrop',
        title: 'Backdrop',
        useCase: 'Layout and theme',
        clouds: ALL,
        summary: 'One quiet background for the page: a scene, or your own wallpaper.',
        keywords: 'background scene image photo wallpaper',
        code: '<c-silica-backdrop scene="lattice">\n    <!-- content -->\n</c-silica-backdrop>'
    },
    {
        id: 'panel',
        title: 'Panel',
        useCase: 'Layout and theme',
        clouds: ALL,
        summary: 'Glass card for any content.',
        keywords: 'card container surface',
        code: '<c-silica-panel>Any content</c-silica-panel>'
    },
    {
        id: 'button',
        title: 'Button',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Pill button in glass or solid accent.',
        keywords: 'action cta submit',
        code: '<c-silica-button label="Save" variant="prominent" onclick={handleSave}></c-silica-button>'
    },
    {
        id: 'input',
        title: 'Text input',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Text field or textarea with browser validation.',
        keywords: 'field email textarea form',
        code: '<c-silica-input label="Email" type="email" required onchange={handleEmail}></c-silica-input>'
    },
    {
        id: 'toggle',
        title: 'Toggle',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'On and off switch.',
        keywords: 'switch setting',
        code: '<c-silica-toggle label="Notifications" checked={notify} onchange={handleToggle}></c-silica-toggle>'
    },
    {
        id: 'checkbox',
        title: 'Checkbox',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Checkbox, with an indeterminate state.',
        keywords: 'tick select',
        code: '<c-silica-checkbox label="Email me updates" onchange={handleCheck}></c-silica-checkbox>'
    },
    {
        id: 'radio-group',
        title: 'Radio group',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'One choice from a short list.',
        keywords: 'option choice',
        code: '<c-silica-radio-group label="Priority" options={options} value={value} onchange={handleChange}></c-silica-radio-group>'
    },
    {
        id: 'slider',
        title: 'Slider',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Range slider with a glass thumb.',
        keywords: 'range number',
        code: '<c-silica-slider label="Discount" min="0" max="50" value="15" unit="%" show-value onchange={handleChange}></c-silica-slider>'
    },
    {
        id: 'option-cards',
        title: 'Option cards',
        useCase: 'Forms and input',
        clouds: ['b2b', 'd2c', 'experience', 'service'],
        summary: 'Radio buttons as cards, for delivery, plans or addresses.',
        keywords: 'delivery payment address plan radio',
        code: '<c-silica-option-cards label="Delivery" options={options} value={value} onchange={handleChange}></c-silica-option-cards>'
    },
    {
        id: 'quantity-stepper',
        title: 'Quantity stepper',
        useCase: 'Forms and input',
        clouds: ['b2b', 'd2c', 'sales'],
        summary: 'Quantity that follows minimum, maximum and increment rules.',
        keywords: 'number amount plus minus',
        code: '<c-silica-quantity-stepper value="12" min="6" step="6" onchange={handleQuantity}></c-silica-quantity-stepper>'
    },
    {
        id: 'rating',
        title: 'Rating',
        useCase: 'Forms and input',
        clouds: ['d2c', 'experience', 'service'],
        summary: 'Stars, read-only or editable.',
        keywords: 'stars review csat survey feedback',
        code: '<c-silica-rating editable label="Your rating" value={rating} onchange={handleRating}></c-silica-rating>'
    },
    {
        id: 'tab-bar',
        title: 'Tab bar',
        useCase: 'Navigation',
        clouds: ALL,
        summary: 'Floating tabs with a sliding lens.',
        keywords: 'menu tabs',
        code: '<c-silica-tab-bar items={tabs} value={tab} onselect={handleTab}></c-silica-tab-bar>'
    },
    {
        id: 'segmented-control',
        title: 'Segmented control',
        useCase: 'Navigation',
        clouds: ALL,
        summary: 'Switch between a few views.',
        keywords: 'switch view toggle',
        code: '<c-silica-segmented-control label="Range" options={ranges} value={range} onchange={handleRange}></c-silica-segmented-control>'
    },
    {
        id: 'paginator',
        title: 'Paginator',
        useCase: 'Navigation',
        clouds: ALL,
        summary: 'Page numbers for long lists.',
        keywords: 'pages next previous',
        code: '<c-silica-paginator total-items="240" page-size="10" page={page} onpagechange={handlePage}></c-silica-paginator>'
    },
    {
        id: 'checkout-steps',
        title: 'Step progress',
        useCase: 'Navigation',
        clouds: ['b2b', 'd2c', 'experience', 'service'],
        summary: 'Progress through a multi-step flow, such as onboarding or intake.',
        keywords: 'wizard stepper checkout onboarding path',
        code: '<c-silica-checkout-steps steps={steps} value={step} onstepselect={handleStep}></c-silica-checkout-steps>',
        wide: true
    },
    {
        id: 'search-bar',
        title: 'Search bar',
        useCase: 'Search and filter',
        clouds: ALL,
        summary: 'Search field with keyboard-friendly suggestions.',
        keywords: 'find typeahead lookup autocomplete',
        code: '<c-silica-search-bar suggestions={suggestions} ontermchange={handleTerm} onsearch={handleSearch}></c-silica-search-bar>'
    },
    {
        id: 'facet-filter',
        title: 'Facet filter',
        useCase: 'Search and filter',
        clouds: ['b2b', 'd2c', 'experience', 'service'],
        summary: 'Filter groups with counts and removable chips.',
        keywords: 'refine facets checkbox',
        code: '<c-silica-facet-filter facets={facets} value={filters} onchange={handleFilter}></c-silica-facet-filter>'
    },
    {
        id: 'datatable',
        title: 'Data table',
        useCase: 'Data and metrics',
        clouds: ALL,
        summary: 'Sortable, selectable, paginated table.',
        keywords: 'grid list records rows',
        code: '<c-silica-datatable key-field="id" columns={columns} data={rows} selectable></c-silica-datatable>',
        wide: true
    },
    {
        id: 'stat',
        title: 'Stat',
        useCase: 'Data and metrics',
        clouds: ['sales', 'service', 'experience', 'b2b'],
        summary: 'Headline number with count-up, change and trend line.',
        keywords: 'kpi metric dashboard number sparkline',
        code: '<c-silica-stat label="Pipeline" value="128400" format="currency" change="0.08" trend={trend}></c-silica-stat>'
    },
    {
        id: 'modal',
        title: 'Modal',
        useCase: 'Messages and dialogs',
        clouds: ALL,
        summary: 'Dialog that becomes a bottom sheet on phones.',
        keywords: 'dialog popup sheet',
        code: '<c-silica-modal heading="Confirm" open={isOpen} onclose={handleClose}></c-silica-modal>'
    },
    {
        id: 'toast',
        title: 'Toast',
        useCase: 'Messages and dialogs',
        clouds: ALL,
        summary: 'Stacked notifications with entrance effects and a busy state.',
        keywords: 'notification alert snackbar undo',
        code: '<c-silica-toast></c-silica-toast>\n\n// in your component\nthis.template.querySelector(\'c-silica-toast\')\n    .show({ title: \'Saved\', variant: \'success\' });\n\n// busy first, then the result\nconst id = toast.show({ variant: \'busy\', title: \'Saving\' });\ntoast.update(id, { variant: \'success\', title: \'Saved\' });'
    },
    {
        id: 'carousel',
        title: 'Carousel',
        useCase: 'Content',
        clouds: ['experience', 'd2c'],
        summary: 'Banner slides with a glass caption.',
        keywords: 'hero banner slides slideshow',
        code: '<c-silica-carousel slides={slides} autoplay="6" onslideclick={handleSlide}></c-silica-carousel>',
        wide: true
    },
    {
        id: 'accordion',
        title: 'Accordion',
        useCase: 'Content',
        clouds: ['experience', 'service', 'd2c'],
        summary: 'Expandable sections for FAQs and details.',
        keywords: 'faq expand collapse knowledge',
        code: '<c-silica-accordion sections={sections}></c-silica-accordion>'
    },
    {
        id: 'product-card',
        title: 'Product card',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'd2c'],
        summary: 'Product tile with price, rating and stock.',
        keywords: 'tile item catalog',
        code: '<c-silica-product-card product={product} onaddtocart={handleAdd}></c-silica-product-card>'
    },
    {
        id: 'product-gallery',
        title: 'Product gallery',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'd2c'],
        summary: 'Images with thumbnails, swipe and zoom.',
        keywords: 'images photos media zoom',
        code: '<c-silica-product-gallery images={images}></c-silica-product-gallery>'
    },
    {
        id: 'price',
        title: 'Price',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'd2c', 'sales'],
        summary: 'Price with list price, savings and unit.',
        keywords: 'money amount discount contract',
        code: '<c-silica-price price="16.9" list-price="21" unit="bottle" show-savings></c-silica-price>'
    },
    {
        id: 'tier-pricing',
        title: 'Tier pricing',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'sales'],
        summary: 'Volume price breaks with a nudge to the next tier.',
        keywords: 'volume discount quantity breaks',
        code: '<c-silica-tier-pricing tiers={tiers} quantity={quantity} ontierselect={handleTier}></c-silica-tier-pricing>'
    },
    {
        id: 'variant-picker',
        title: 'Variant picker',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'd2c'],
        summary: 'Colour swatches and size buttons.',
        keywords: 'color colour size swatch attributes',
        code: '<c-silica-variant-picker attributes={attributes} value={selection} onchange={handleVariant}></c-silica-variant-picker>'
    },
    {
        id: 'stock-status',
        title: 'Stock status',
        useCase: 'Products and pricing',
        clouds: ['b2b', 'd2c', 'sales', 'service'],
        summary: 'Availability with an optional level meter.',
        keywords: 'inventory availability',
        code: '<c-silica-stock-status quantity="7" capacity="40"></c-silica-stock-status>'
    },
    {
        id: 'cart-item',
        title: 'Cart item',
        useCase: 'Orders',
        clouds: ['b2b', 'd2c'],
        summary: 'Order line with quantity, total and remove.',
        keywords: 'line cart basket',
        code: '<c-silica-cart-item item={item} onquantitychange={handleQuantity} onitemremove={handleRemove}></c-silica-cart-item>',
        wide: true
    },
    {
        id: 'order-summary',
        title: 'Order summary',
        useCase: 'Orders',
        clouds: ['b2b', 'd2c'],
        summary: 'Totals, promo codes and an action button.',
        keywords: 'total cart checkout tax promo',
        code: '<c-silica-order-summary lines={lines} total={total} button-label="Continue" oncheckout={handleContinue}></c-silica-order-summary>'
    },
    {
        id: 'order-timeline',
        title: 'Order timeline',
        useCase: 'Orders',
        clouds: ['b2b', 'd2c', 'service', 'experience'],
        summary: 'Order, shipment or case progress.',
        keywords: 'tracking case history status shipment',
        code: '<c-silica-order-timeline events={events}></c-silica-order-timeline>'
    },
    {
        id: 'quick-order',
        title: 'Quick order',
        useCase: 'Orders',
        clouds: ['b2b'],
        summary: 'Order by SKU, with paste from a spreadsheet.',
        keywords: 'bulk sku reorder paste',
        code: '<c-silica-quick-order errors={errors} onquickorder={handleItems}></c-silica-quick-order>'
    },
    {
        id: 'lettering',
        title: 'Lettering',
        useCase: 'Text and motion',
        clouds: ALL,
        summary: 'Headlines as vapor, cut mesh, folded ribbon or loose sand. Point at them.',
        keywords: 'text type title vapor vapour mesh ribbon particle headline effect',
        code: '<c-silica-lettering text="Silica" effect="vapor" size="72"></c-silica-lettering>',
        wide: true
    },
    {
        id: 'marquee',
        title: 'Marquee',
        useCase: 'Text and motion',
        clouds: ['experience', 'd2c', 'media'],
        summary: 'Drifting words or logos that change colour under a glass lens.',
        keywords: 'blend ticker logos scroll',
        code: '<c-silica-marquee items={items} duration="24"></c-silica-marquee>',
        wide: true
    },
    {
        id: 'reveal',
        title: 'Reveal',
        useCase: 'Text and motion',
        clouds: ['experience', 'd2c', 'media', 'education'],
        summary: 'Content clears, pours, unfolds or rises as you scroll to it.',
        keywords: 'scroll effect animation entrance',
        code: '<c-silica-reveal effect="pour">\n    <!-- content -->\n</c-silica-reveal>'
    },
    {
        id: 'hover',
        title: 'Hover',
        useCase: 'Text and motion',
        clouds: ALL,
        summary: 'Thaw, tilt, sheen or magnet: a pointer effect for any content.',
        keywords: 'mouse hover effect tilt frost magnet',
        code: '<c-silica-hover effect="thaw">\n    <!-- content -->\n</c-silica-hover>'
    },
    {
        id: 'scene',
        title: 'Scene',
        useCase: 'Layout and theme',
        clouds: ALL,
        summary: 'A living background for a banner or section.',
        keywords: 'background neural tunnel animated particles hero',
        code: '<c-silica-scene preset="dunes" min-height="320px">\n    <!-- content -->\n</c-silica-scene>',
        page: 'scenes',
        pageLabel: 'See components on scenes',
        wide: true
    },
    {
        id: 'pane-gallery',
        title: 'Pane gallery',
        useCase: 'Galleries',
        clouds: ['experience', 'd2c', 'media', 'education'],
        summary: 'Accordion gallery whose panes swell towards the pointer.',
        keywords: 'accordion gallery images hover',
        code: '<c-silica-pane-gallery items={items} onpaneselect={handleSelect}></c-silica-pane-gallery>',
        wide: true
    },
    {
        id: 'strata-gallery',
        title: 'Strata gallery',
        useCase: 'Galleries',
        clouds: ['experience', 'd2c', 'media', 'education'],
        summary: 'Scroll inside: passed slides press into layers of glass.',
        keywords: 'scroll stack cards images layers',
        code: '<c-silica-strata-gallery items={items} onlayerchange={handleLayer}></c-silica-strata-gallery>'
    },
    {
        id: 'reed-gallery',
        title: 'Reed gallery',
        useCase: 'Galleries',
        clouds: ['experience', 'd2c', 'media', 'education'],
        summary: 'Images change as reeds of fluted glass turn.',
        keywords: 'carousel slider images fluted transition',
        code: '<c-silica-reed-gallery items={items} reeds="12"></c-silica-reed-gallery>'
    },
    {
        id: 'action-button',
        title: 'Action button',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Click effects, plus busy, done and error states.',
        keywords: 'button click effect ripple shatter pour spark loading',
        code: '<c-silica-action-button label="Save" effect="shatter" state={saveState} primary onpress={handleSave}></c-silica-action-button>'
    },
    {
        id: 'hold-button',
        title: 'Hold button',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Hold to confirm, for actions that are hard to undo.',
        keywords: 'button delete confirm danger press',
        code: '<c-silica-hold-button label="Hold to delete" onconfirm={handleDelete}></c-silica-hold-button>'
    },
    {
        id: 'liquid-list',
        title: 'Liquid list',
        useCase: 'Forms and input',
        clouds: ALL,
        summary: 'Drag to reorder; rows stretch and part like liquid.',
        keywords: 'drag drop sort reorder priority',
        code: '<c-silica-liquid-list items={items} numbered onreorder={handleReorder}></c-silica-liquid-list>'
    },
    {
        id: 'ghost-input',
        title: 'Ghost input',
        useCase: 'Forms and input',
        clouds: ['service', 'sales', 'experience', 'health'],
        summary: 'Offers the rest of the sentence. Tab accepts it.',
        keywords: 'autocomplete ghost complete ai reply suggestion agentforce',
        code: '<c-silica-ghost-input label="Reply" phrases={phrases} ondraftchange={handleDraft}></c-silica-ghost-input>'
    },
    {
        id: 'banner',
        title: 'Banner',
        useCase: 'Messages and dialogs',
        clouds: ALL,
        summary: 'Page-wide notices that share one strip.',
        keywords: 'notification announcement alert outage',
        code: '<c-silica-banner messages={messages} onbannerdismiss={handleDismiss}></c-silica-banner>',
        wide: true
    },
    {
        id: 'loader',
        title: 'Loader',
        useCase: 'Messages and dialogs',
        clouds: ALL,
        summary: 'Hourglass, crystal, sift, ripple and anneal, with real progress.',
        keywords: 'loading spinner progress wait',
        code: '<c-silica-loader kind="hourglass" label="Loading"></c-silica-loader>\n<c-silica-loader kind="anneal" label="Importing" value={percent}></c-silica-loader>',
        wide: true
    },
    {
        id: 'payment-card',
        title: 'Payment card',
        useCase: 'Cards and rewards',
        clouds: ['b2b', 'd2c', 'experience'],
        summary: 'Stored card that tilts, catches light and flips. Last four digits only.',
        keywords: 'credit card wallet bank',
        code: '<c-silica-payment-card holder="Asha Rao" last4="4417" expiry="08/29" finish="aurora"></c-silica-payment-card>'
    },
    {
        id: 'scratch-card',
        title: 'Scratch card',
        useCase: 'Cards and rewards',
        clouds: ['d2c', 'experience', 'media'],
        summary: 'Scrape the frost away to reveal an offer.',
        keywords: 'reward promo coupon game loyalty',
        code: '<c-silica-scratch-card prompt="Scratch for your code" onreveal={handleReveal}>\n    <!-- hidden content -->\n</c-silica-scratch-card>'
    },
    {
        id: 'key-reveal',
        title: 'Key reveal',
        useCase: 'Data and metrics',
        clouds: ['service', 'experience', 'health', 'revenue'],
        summary: 'Masked value that clears on request, then frosts over.',
        keywords: 'api key secret mask password member id privacy',
        code: '<c-silica-key-reveal label="Member ID" value={memberId} seconds="10" onreveal={logAccess}></c-silica-key-reveal>'
    },
    {
        id: 'context-meter',
        title: 'Context meter',
        useCase: 'Data and metrics',
        clouds: ALL,
        summary: 'What is filling a limit, such as an AI agent’s context.',
        keywords: 'agentforce tokens ai usage storage limit',
        code: '<c-silica-context-meter segments={segments} limit="128000" unit="tokens"></c-silica-context-meter>'
    },
    {
        id: 'flow-choice',
        title: 'Flow choice',
        useCase: 'Screen Flows',
        clouds: ALL,
        summary: 'Choice cards, single or multiple, with Flow validation.',
        keywords: 'screen flow radio picklist question',
        code: '<!-- Flow Builder: add "Silica Flow Choice" to a screen.\n     Choices: a text collection of "Label | description | value" -->'
    },
    {
        id: 'flow-scale',
        title: 'Flow scale',
        useCase: 'Screen Flows',
        clouds: ALL,
        summary: 'Score from low to high, for satisfaction or likelihood.',
        keywords: 'screen flow survey nps csat rating',
        code: '<!-- Flow Builder: add "Silica Flow Scale" to a screen.\n     Output: value -->'
    },
    {
        id: 'flow-signature',
        title: 'Flow signature',
        useCase: 'Screen Flows',
        clouds: ALL,
        summary: 'Draw or type a signature; hands back an image and time.',
        keywords: 'screen flow sign consent agreement',
        code: '<!-- Flow Builder: add "Silica Flow Signature" to a screen.\n     Outputs: signature (PNG data URL), signedAt -->'
    },
    {
        id: 'flow-nav',
        title: 'Flow navigation',
        useCase: 'Screen Flows',
        clouds: ALL,
        summary: 'Progress with Back, Next and Finish.',
        keywords: 'screen flow footer steps progress buttons',
        code: '<!-- Flow Builder: hide the standard footer, then add\n     "Silica Flow Navigation" last on the screen -->'
    },
    {
        id: 'sla-timer',
        title: 'SLA timer',
        useCase: 'Case management',
        clouds: ['service'],
        summary: 'Milestone countdown that warns, then shows how late it is.',
        keywords: 'case milestone entitlement countdown deadline',
        code: '<c-silica-sla-timer label="First response" started-at={start} target-at={target} onbreach={handleBreach}></c-silica-sla-timer>'
    },
    {
        id: 'case-thread',
        title: 'Case thread',
        useCase: 'Case management',
        clouds: ['service', 'experience'],
        summary: 'One timeline across channels, with internal notes kept apart.',
        keywords: 'case feed email chat conversation comments',
        code: '<c-silica-case-thread messages={messages} onreply={handleReply}></c-silica-case-thread>'
    },
    {
        id: 'deal-path',
        title: 'Deal path',
        useCase: 'Selling and quoting',
        clouds: ['sales'],
        summary: 'Stages with exit criteria and a stall warning.',
        keywords: 'opportunity sales path stage',
        code: '<c-silica-deal-path stages={stages} value={stage} days-in-stage="19" onadvance={handleAdvance}></c-silica-deal-path>',
        wide: true
    },
    {
        id: 'forecast-prism',
        title: 'Forecast prism',
        useCase: 'Selling and quoting',
        clouds: ['sales'],
        summary: 'Forecast against quota, split by certainty.',
        keywords: 'quota commit best case pipeline chart',
        code: '<c-silica-forecast-prism quota="500000" closed="180000" commit="140000" best="90000" pipeline="160000"></c-silica-forecast-prism>'
    },
    {
        id: 'discount-guard',
        title: 'Discount guard',
        useCase: 'Selling and quoting',
        clouds: ['revenue', 'sales'],
        summary: 'What a discount does to margin, and who must approve it.',
        keywords: 'cpq approval quote margin slider',
        code: '<c-silica-discount-guard list-price="48000" cost="29000" levels={levels} ondiscountchange={handleDiscount}></c-silica-discount-guard>'
    },
    {
        id: 'bundle-builder',
        title: 'Bundle builder',
        useCase: 'Selling and quoting',
        clouds: ['revenue', 'b2b'],
        summary: 'Configurator with requires, excludes and a live total.',
        keywords: 'cpq configure product bundle options',
        code: '<c-silica-bundle-builder groups={groups} base-price="1200" onconfigchange={handleConfig}></c-silica-bundle-builder>',
        wide: true
    },
    {
        id: 'vitals',
        title: 'Vitals',
        useCase: 'Industry',
        clouds: ['health'],
        summary: 'Readings against the reference range you supply.',
        keywords: 'patient health observation blood pressure',
        code: '<c-silica-vitals readings={readings}></c-silica-vitals>'
    },
    {
        id: 'dose-day',
        title: 'Dose day',
        useCase: 'Industry',
        clouds: ['health'],
        summary: 'A day of medication to mark as taken.',
        keywords: 'patient medication schedule adherence',
        code: '<c-silica-dose-day doses={doses} ondosechange={handleDose}></c-silica-dose-day>'
    },
    {
        id: 'degree-map',
        title: 'Degree map',
        useCase: 'Industry',
        clouds: ['education'],
        summary: 'Courses by term. Pick one to light up its prerequisites.',
        keywords: 'student course program plan credits advisor',
        code: '<c-silica-degree-map terms={terms} credits-required="120"></c-silica-degree-map>',
        wide: true
    },
    {
        id: 'flight-planner',
        title: 'Flight planner',
        useCase: 'Industry',
        clouds: ['media'],
        summary: 'Campaign flights on a calendar, with delivery against pace.',
        keywords: 'advertising campaign schedule gantt pacing',
        code: '<c-silica-flight-planner flights={flights}></c-silica-flight-planner>',
        wide: true
    }
];

/** Use cases in the order they appear in the gallery. */
export const USE_CASES = [
    'Layout and theme',
    'Text and motion',
    'Galleries',
    'Forms and input',
    'Navigation',
    'Search and filter',
    'Data and metrics',
    'Messages and dialogs',
    'Content',
    'Cards and rewards',
    'Screen Flows',
    'Case management',
    'Selling and quoting',
    'Products and pricing',
    'Orders',
    'Industry'
];
