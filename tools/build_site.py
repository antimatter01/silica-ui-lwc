#!/usr/bin/env python3
"""Builds docs/index.html, the GitHub Pages site for Silica UI.

Run from the repo root:  python3 tools/build_site.py
The install links use the newest "Silica UI@x.y.z-n" alias in sfdx-project.json.
"""
import html
import json
import pathlib
import re
import struct
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'docs' / 'index.html'
REPO = 'https://github.com/antimatter01/silica-ui-lwc'
LINKEDIN = 'https://www.linkedin.com/in/deepbanerjee-salesforce-specialist/'
SITE = 'https://antimatter01.github.io/silica-ui-lwc/'

project = json.loads((ROOT / 'sfdx-project.json').read_text())
aliases = project.get('packageAliases', {})
versions = sorted(
    ((tuple(int(x) for x in re.split(r'[.-]', k.split('@')[1])), k, v) for k, v in aliases.items() if '@' in k),
    reverse=True,
)
if versions:
    _, VERSION_ALIAS, PKG_ID = versions[0]
    VERSION = VERSION_ALIAS.split('@')[1].rsplit('-', 1)[0]
else:
    VERSION_ALIAS, PKG_ID, VERSION = 'Silica UI', '04t_NOT_RELEASED_YET', '1.0.0'
API = project.get('sourceApiVersion', '62.0')

PROD_URL = f'https://login.salesforce.com/packaging/installPackage.apexp?p0={PKG_ID}'
SANDBOX_URL = f'https://test.salesforce.com/packaging/installPackage.apexp?p0={PKG_ID}'


def esc(s):
    return html.escape(s, quote=True)


def code(src, lang='html'):
    src = src.strip('\n')
    return f'<pre class="code" data-lang="{lang}"><button class="copy" type="button" aria-label="Copy code">Copy</button><code>{esc(src)}</code></pre>'


def md(s):
    """Tiny inline markup: `code` and **bold**."""
    s = esc(s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    return s


# --------------------------------------------------------------------------
# Component reference data (keep in step with the @api properties)
# --------------------------------------------------------------------------
TONE = ('tone', '`light` | `dark`', '`light`', 'Text colour of the control: `light` for light glass, `dark` for dark glass. Inside `c-silica-theme` the theme usually takes care of this.')
NOLIQ = ('disable-liquid', 'Boolean', 'false', 'Turns refraction off for this component (blur stays). Useful for long lists.')

COMPONENTS = [
    dict(
        id='theme', tag='c-silica-theme', title='Theme',
        summary='Switches every Silica component inside it to another look. It only sets design tokens, which inherit through shadow DOM, so the components themselves need no changes.',
        attrs=[
            ('name', '`liquid` | `frost` | `frost-light`', '`liquid`', '`liquid`: specular rim and refraction. `frost`: clean, flat frosted glass with hairline borders. `frost-light` is shorthand for `frost` with `tone="light"`. `frost-dark` from 1.0.0 now shows `frost`.'),
            ('tone', '`dark` | `light`', '`dark`', 'What the glass sits on. Frost uses light text on dark backgrounds and dark text on light ones. The default scene is light, so use `light` with it.'),
        ],
        slots=[('(default)', 'Your content.')],
        example='''
<c-silica-theme name="frost" tone="light">
    <c-silica-backdrop>
        <!-- every Silica component in here uses the Frost look -->
    </c-silica-backdrop>
</c-silica-theme>''',
    ),
    dict(
        id='backdrop', tag='c-silica-backdrop', title='Backdrop',
        summary='One background for the page: a quiet animated scene, or your own wallpaper or photo. Glass needs something to blur and bend, and most Lightning pages are flat white.',
        attrs=[
            ('scene', '`lattice` | `dunes` | `caustics` | `tunnel` | `dust`', '`lattice`', 'The animated scene, drawn slowly and faintly. Shown unless a wallpaper is set.'),
            ('palette', '`ice` | `night` | `ember`', '`ice`', 'Scene colours. Ice is light; night and ember are dark, so put `tone="dark"` on the glass.'),
            ('preset', '`aurora` | `ocean` | `photo`', '–', 'Wallpaper. Setting it turns the scene off. Aurora and Ocean are light, Photo is dark. `photo` shows `image-url`, or the bundled `silicaPhoto` static resource.'),
            ('image-url', 'String', '–', 'Background photo; also turns the scene off. Allowed: `https://` and `http://` URLs, relative paths such as a static resource URL, and `data:image/…`. Anything else is ignored.'),
            ('min-height', 'CSS length', '`360px`', 'One CSS length such as `480px`, `100vh` or `100%`. Other values fall back to 360px.'),
            ('still', 'Boolean', 'false', 'Stops the slow drift of the colour blobs.'),
        ],
        slots=[('(default)', 'Your content, drawn above the background.')],
        example='''
<!-- an animated scene -->
<c-silica-backdrop scene="dunes" min-height="100vh">
    ...
</c-silica-backdrop>

<!-- or your own photo -->
<c-silica-backdrop preset="photo" image-url={photoUrl} min-height="100vh">
    ...
</c-silica-backdrop>''',
        js='''
import PHOTO from '@salesforce/resourceUrl/myPhoto';
export default class MyPage extends LightningElement {
    photoUrl = PHOTO;
}''',
    ),
    dict(
        id='panel', tag='c-silica-panel', title='Panel',
        summary='The basic glass surface: a card for any content.',
        attrs=[
            ('variant', '`regular` | `clear` | `tinted`', '`regular`', '`clear` is barely-there glass for busy backgrounds; `tinted` fills with `--silica-accent`.'),
            ('padding', '`none` | `small` | `medium` | `large`', '`medium`', 'Inner spacing. Shrinks a little on phones.'),
            ('interactive', 'Boolean', 'false', 'Adds a hover lift and a highlight that follows the pointer.'),
            TONE, NOLIQ,
        ],
        slots=[('(default)', 'Panel content.')],
        example='''
<c-silica-panel variant="regular" padding="large">
    <h2>Pipeline</h2>
    <p>$128,400 this quarter</p>
</c-silica-panel>''',
    ),
    dict(
        id='button', tag='c-silica-button', title='Button',
        summary='A pill-shaped glass button with a press squish. Listen for the normal `click` event.',
        attrs=[
            ('label', 'String', '–', 'Button text.'),
            ('variant', '`glass` | `prominent` | `tinted`', '`glass`', '`prominent` is the solid accent button for the main action; `tinted` is a softer accent.'),
            ('size', '`small` | `medium` | `large`', '`medium`', ''),
            ('disabled', 'Boolean', 'false', ''),
            ('type', '`button` | `submit` | `reset`', '`button`', 'Note: a button inside shadow DOM does not submit a `<form>` outside it. Handle `click` instead.'),
            ('aria-label', 'String', '–', 'Accessible name when the button has no visible text.'),
            TONE, NOLIQ,
        ],
        events=[('click', 'native', 'The button was clicked.')],
        methods=[('focus()', 'Moves focus to the button.')],
        slots=[('(default)', 'Optional content (for example an icon) shown with the label.')],
        example='''
<c-silica-button label="Save" variant="prominent" onclick={handleSave}></c-silica-button>
<c-silica-button label="Cancel" onclick={handleCancel}></c-silica-button>''',
    ),
    dict(
        id='toggle', tag='c-silica-toggle', title='Toggle',
        summary='An on/off switch with a glass thumb.',
        attrs=[('label', 'String', '–', ''), ('checked', 'Boolean', 'false', ''), ('disabled', 'Boolean', 'false', ''), TONE, NOLIQ],
        events=[('change', '`{ checked }`', 'The switch was flipped.')],
        example='''
<c-silica-toggle label="Notifications" checked={notify} onchange={handleNotify}></c-silica-toggle>''',
        js='''
handleNotify(event) {
    this.notify = event.detail.checked;
}''',
    ),
    dict(
        id='segmented', tag='c-silica-segmented-control', title='Segmented control',
        summary='A row of options with a sliding glass thumb. Arrow keys move the selection. If the options do not fit, the row scrolls sideways.',
        attrs=[
            ('options', 'Array of `{ label, value }`', '[]', ''),
            ('value', 'String', 'first option', 'The selected value.'),
            ('label', 'String', '–', 'Accessible name for the group.'),
            TONE, NOLIQ,
        ],
        events=[('change', '`{ value }`', 'A new option was selected.')],
        example='''
<c-silica-segmented-control label="Range" options={ranges} value={range} onchange={handleRange}>
</c-silica-segmented-control>''',
        js='''
ranges = [
    { label: 'Day', value: 'day' },
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' }
];
range = 'week';
handleRange(event) {
    this.range = event.detail.value;
}''',
    ),
    dict(
        id='tabbar', tag='c-silica-tab-bar', title='Tab bar',
        summary='A floating tab bar with a sliding lens over the selected tab. It scrolls sideways when the tabs do not fit.',
        attrs=[
            ('items', 'Array of `{ label, value, icon }`', '[]', '`icon` is a short text glyph or emoji (optional).'),
            ('value', 'String', 'first item', 'The selected tab.'),
            ('label', 'String', '`Tabs`', 'Accessible name for the navigation landmark.'),
            TONE, NOLIQ,
        ],
        events=[('select', '`{ value }`', 'A tab was chosen.')],
        example='''
<c-silica-tab-bar items={tabs} value={tab} onselect={handleTab}></c-silica-tab-bar>''',
        js='''
tabs = [
    { label: 'Overview', value: 'overview', icon: '◎' },
    { label: 'Forms', value: 'forms', icon: '✎' }
];
tab = 'overview';
handleTab(event) {
    this.tab = event.detail.value;
}''',
    ),
    dict(
        id='modal', tag='c-silica-modal', title='Modal',
        summary='A glass dialog over a dimmed backdrop. It is controlled: you set `open`, and it fires `close` when the user presses Esc, clicks the close button or clicks outside. Focus moves into the dialog, stays there while it is open, and goes back to where it was afterwards. On phones it becomes a bottom sheet.',
        attrs=[
            ('open', 'Boolean', 'false', 'Shows the dialog.'),
            ('heading', 'String', '–', 'Dialog title (also its accessible name).'),
            ('disable-scrim-close', 'Boolean', 'false', 'Keep it open when the user clicks outside.'),
            TONE, NOLIQ,
        ],
        events=[('close', '–', 'The user asked to close it. Set `open` to false.')],
        slots=[('(default)', 'Dialog body.'), ('footer', 'Action buttons.')],
        example='''
<c-silica-button label="Delete" onclick={openConfirm}></c-silica-button>

<c-silica-modal heading="Delete record?" open={confirmOpen} onclose={closeConfirm}>
    This can't be undone.
    <c-silica-button slot="footer" label="Cancel" onclick={closeConfirm}></c-silica-button>
    <c-silica-button slot="footer" label="Delete" variant="prominent" onclick={doDelete}></c-silica-button>
</c-silica-modal>''',
        js='''
confirmOpen = false;
openConfirm() { this.confirmOpen = true; }
closeConfirm() { this.confirmOpen = false; }''',
    ),
    dict(
        id='slider', tag='c-silica-slider', title='Slider',
        summary='A range slider. Its glass thumb turns into a clear lens while you drag it. Mouse, touch and arrow keys all work (it is a native range input underneath).',
        attrs=[
            ('label', 'String', '–', ''), ('min', 'Number', '0', ''), ('max', 'Number', '100', ''), ('step', 'Number', '1', ''),
            ('value', 'Number', 'min', ''), ('show-value', 'Boolean', 'false', 'Shows the value next to the label.'),
            ('unit', 'String', '–', 'Appended to the shown value, e.g. `%`.'), ('disabled', 'Boolean', 'false', ''), TONE, NOLIQ,
        ],
        events=[('change', '`{ value }`', 'The value changed (fires while dragging).')],
        example='''
<c-silica-slider label="Discount" min="0" max="50" step="5" value={discount}
                 show-value unit="%" onchange={handleDiscount}></c-silica-slider>''',
    ),
    dict(
        id='input', tag='c-silica-input', title='Input',
        summary='A text field or textarea on glass. Validation uses the browser\'s built-in rules (required, type, pattern, min, max), so error messages come from the browser in the user\'s language.',
        attrs=[
            ('label', 'String', '–', ''), ('name', 'String', '–', ''),
            ('type', '`text` | `email` | `password` | `number` | `search` | `tel` | `url` | `date` | `time` | `textarea`', '`text`', ''),
            ('value', 'String', '–', ''), ('placeholder', 'String', '–', ''), ('required', 'Boolean', 'false', ''),
            ('disabled', 'Boolean', 'false', ''), ('read-only', 'Boolean', 'false', ''),
            ('max-length', 'Number', '–', ''), ('min', 'Number / String', '–', ''), ('max', 'Number / String', '–', ''), ('step', 'Number', '–', ''),
            ('pattern', 'String', '–', 'Regular expression the value must match.'), ('autocomplete', 'String', '–', ''),
            ('rows', 'Number', '3', 'Rows for `type="textarea"`.'),
            ('field-level-help', 'String', '–', 'Help text under the field.'),
            ('message-when-invalid', 'String', '–', 'Replaces the browser\'s error message.'),
            TONE, NOLIQ,
        ],
        events=[('change', '`{ value }`', 'Fires on every keystroke.')],
        methods=[
            ('checkValidity()', 'Returns true when the value is valid.'),
            ('reportValidity()', 'Shows the error message if invalid, and returns validity.'),
            ('setCustomValidity(message)', 'Forces an error (for example from server-side validation). An empty string clears it.'),
            ('focus()', 'Moves focus to the field.'),
        ],
        example='''
<c-silica-input label="Email" type="email" required
                field-level-help="We'll send the quote here."
                onchange={handleEmail}></c-silica-input>''',
        js='''
handleSave() {
    const fields = [...this.template.querySelectorAll('c-silica-input')];
    const allValid = fields.reduce((ok, f) => f.reportValidity() && ok, true);
    if (allValid) {
        // save
    }
}''',
    ),
    dict(
        id='checkbox', tag='c-silica-checkbox', title='Checkbox',
        summary='A checkbox with an animated tick and a "partly selected" dash. It uses tint and shadow but no live blur, so it stays cheap when repeated (one per table row).',
        attrs=[
            ('label', 'String', '–', ''), ('hide-label', 'Boolean', 'false', 'Keeps the label for screen readers only.'),
            ('name', 'String', '–', ''), ('checked', 'Boolean', 'false', ''),
            ('indeterminate', 'Boolean', 'false', 'Shows a dash. Cleared when the user clicks.'),
            ('disabled', 'Boolean', 'false', ''), TONE,
        ],
        events=[('change', '`{ checked }`', '')],
        methods=[('focus()', '')],
        example='''
<c-silica-checkbox label="I agree to the terms" onchange={handleAgree}></c-silica-checkbox>''',
    ),
    dict(
        id='radio', tag='c-silica-radio-group', title='Radio group',
        summary='Radio buttons built on native radios, so arrow keys and screen readers work as normal.',
        attrs=[
            ('label', 'String', '–', 'Group label.'),
            ('options', 'Array of `{ label, value, disabled }`', '[]', ''),
            ('value', 'String', '–', 'The selected value.'),
            ('orientation', '`vertical` | `horizontal`', '`vertical`', ''),
            ('disabled', 'Boolean', 'false', 'Disables the whole group.'), TONE,
        ],
        events=[('change', '`{ value }`', '')],
        methods=[('focus()', '')],
        example='''
<c-silica-radio-group label="Priority" options={priorities} value={priority} onchange={handlePriority}>
</c-silica-radio-group>''',
        js='''
priorities = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' }
];
priority = 'medium';''',
    ),
    dict(
        id='paginator', tag='c-silica-paginator', title='Paginator',
        summary='Page numbers with a sliding glass lens. It keeps a fixed number of slots (1 … 4 5 6 … 24) so it never jumps in width, and when space is tight it shrinks to "4 / 24" between the arrows.',
        attrs=[
            ('total-items', 'Number', '–', 'Total number of records. Use with `page-size`.'),
            ('page-size', 'Number', '10', ''),
            ('total-pages', 'Number', '–', 'Use instead of `total-items` + `page-size`.'),
            ('page', 'Number', '1', 'Current page (1-based).'),
            ('sibling-count', 'Number', '1', 'Page numbers shown on each side of the current page.'),
            ('show-summary', 'Boolean', 'false', 'Shows "41–50 of 240".'),
            ('label', 'String', '`Pagination`', 'Accessible name.'),
            TONE, NOLIQ,
        ],
        events=[('pagechange', '`{ page }`', 'The user picked a page. Set `page` to it.')],
        example='''
<c-silica-paginator total-items="240" page-size="10" page={page} show-summary
                    onpagechange={handlePage}></c-silica-paginator>''',
    ),
    dict(
        id='datatable', tag='c-silica-datatable', title='Data table',
        summary='A table on a glass surface: sortable columns, row selection, built-in paging and formatted values. When its columns do not fit (under 600px, or whenever they would scroll sideways) each row becomes a card, and a "Select all / Sort by" toolbar replaces the header.',
        attrs=[
            ('columns', 'Array (see below)', '[]', ''),
            ('data', 'Array of objects', '[]', ''),
            ('key-field', 'String', '`id`', 'Field that uniquely identifies a row, e.g. `Id`.'),
            ('selectable', 'Boolean', 'false', 'Adds a checkbox to each row.'),
            ('clickable-rows', 'Boolean', 'false', 'Rows can be focused, and Enter or Space fires `rowclick`. Set it when rows open something.'),
            ('page-size', 'Number', '0', 'Rows per page; 0 shows everything.'),
            ('max-height', 'CSS length', '–', 'Scrolls the table body past this height, e.g. `400px`.'),
            ('sorted-by', 'String', '–', 'Field name currently sorted on.'),
            ('sorted-direction', '`asc` | `desc`', '`asc`', ''),
            ('external-sort', 'Boolean', 'false', 'Don\'t sort internally; handle `sort` yourself (e.g. server-side).'),
            ('selected-row-keys', 'Array of keys', '[]', 'Preselects rows; also readable.'),
            ('layout', '`auto` | `table` | `cards`', '`auto`', '`auto` switches to cards when the columns don\'t fit.'),
            ('label', 'String', '`Data table`', 'Accessible name.'),
            ('empty-message', 'String', '`No records to display`', ''),
            TONE, NOLIQ,
        ],
        events=[
            ('sort', '`{ fieldName, sortDirection }`', 'A sortable column header (or the Sort by picker) was used.'),
            ('rowselection', '`{ selectedRows }`', 'The selection changed.'),
            ('rowclick', '`{ row }`', 'A row was clicked (not its checkbox).'),
        ],
        example='''
<c-silica-datatable key-field="Id" columns={columns} data={opportunities}
                    selectable page-size="10" sorted-by="Amount" sorted-direction="desc"
                    onrowselection={handleSelect} onrowclick={handleRowClick}>
</c-silica-datatable>''',
        js='''
columns = [
    { label: 'Opportunity', fieldName: 'Name', sortable: true },
    { label: 'Account', fieldName: 'Account.Name', sortable: true },   // follows the relationship
    { label: 'Stage', fieldName: 'StageName', type: 'badge',
      variants: { 'Closed Won': 'success', 'Closed Lost': 'error', 'Proposal': 'info' } },
    { label: 'Amount', fieldName: 'Amount', type: 'currency', currencyCode: 'USD', sortable: true },
    { label: 'Probability', fieldName: 'Probability', type: 'percent-fixed' },   // 90 shows as 90%
    { label: 'Close date', fieldName: 'CloseDate', type: 'date', sortable: true }
];''',
        extra='''<h4>Column definition</h4>
<table class="api"><thead><tr><th>Key</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>label</code></td><td>Header text.</td></tr>
<tr><td><code>fieldName</code></td><td>Property of each row object to show.</td></tr>
<tr><td><code>type</code></td><td><code>text</code> (default), <code>number</code>, <code>currency</code>, <code>percent</code> (a fraction: 0.25 shows as 25%), <code>percent-fixed</code> (Salesforce percent fields: 25 shows as 25%), <code>date</code>, <code>datetime</code>, <code>badge</code>. Dates given as <code>YYYY-MM-DD</code> (Salesforce date fields) show the same day in every time zone.</td></tr>
<tr><td><code>sortable</code></td><td>Lets the user sort on this column.</td></tr>
<tr><td><code>currencyCode</code></td><td>ISO code for <code>currency</code> columns, default <code>USD</code>. Whole amounts show without cents.</td></tr>
<tr><td><code>variants</code></td><td>For <code>badge</code> columns: maps a value to <code>neutral</code>, <code>success</code>, <code>warning</code>, <code>error</code> or <code>info</code>.</td></tr>
</tbody></table>''',
    ),
]

TOKENS = [
    ('--silica-accent', '#0a84ff', 'Prominent buttons, toggles, sliders, checked boxes.'),
    ('--silica-blur', '16px', 'Backdrop blur.'),
    ('--silica-saturate', '180%', 'Colour boost behind the glass.'),
    ('--silica-tint', 'rgba(255,255,255,.14)', 'Glass fill.'),
    ('--silica-rim', 'rgba(255,255,255,.65)', 'Specular edge strength.'),
    ('--silica-radius', '24px', 'Panel corner radius (buttons and controls are pills).'),
    ('--silica-refraction', '48', 'Edge displacement in px; 0 turns refraction off.'),
    ('--silica-bezel', '22px', 'Width of the refracting edge band.'),
    ('--silica-liquid', '1', '0 turns refraction off for everything inside.'),
    ('--silica-rim-opacity', '1', '0 removes the specular rim.'),
    ('--silica-border', 'transparent', 'Hairline border on every surface.'),
    ('--silica-shadow', 'soft drop shadow', ''),
    ('--silica-text', '#0b0b0f / #fff', 'Text colour (light / dark tone).'),
    ('--silica-on-accent', '#fff', 'Text and ticks on accent fills.'),
    ('--silica-font', 'system UI stack', ''),
    ('--silica-glow', 'white 35%', 'Pointer-follow highlight on interactive surfaces.'),
    ('--silica-error', 'red', 'Validation messages.'),
    ('--silica-field-tint, --silica-field-tint-focus, --silica-field-line, --silica-field-radius', '', 'Inputs. `--silica-field-line` is the outline, also on the search bar.'),
    ('--silica-thumb-tint, --silica-knob-tint', '', 'Sliding thumbs; toggle and slider knobs.'),
    ('--silica-control-track, --silica-control-fill, --silica-control-border', '', 'Tracks, checkbox and radio boxes.'),
    ('--silica-table-head, --silica-table-line, --silica-table-hover', '', 'Data table.'),
    ('--silica-badge-text, --silica-badge-bg, --silica-badge-border, --silica-badge-dot', '', 'Data table badges.'),
]

SHOTS = [
    ('salesforce-desk', 'Inside Salesforce: real opportunities in the Liquid look'),
    ('salesforce-edit', 'Inside Salesforce: a standard record form in a Silica panel'),
    ('salesforce-frost', 'Inside Salesforce: the same page in the Frost look'),
    ('frost-forms', 'Frost look: forms'),
    ('explore', 'Explore: every component by use case and cloud'),
    ('catalog', 'Commerce components: catalog example'),
    ('orders', 'Cart, delivery and order summary'),
    ('service-desk', 'Service desk layout on the Dunes scene'),
    ('frost-datatable', 'Data table in Frost'),
    ('modal', 'Modal'),
]
MOBILE_SHOTS = [
    ('phone-overview', 'Phone: overview'),
    ('phone-datatable', 'Phone: table rows become cards'),
    ('phone-modal', 'Phone: modal as a bottom sheet'),
]

# --------------------------------------------------------------------------
# Everything else: written from the catalog, ARCHITECTURE.md and the source
# --------------------------------------------------------------------------
LWC = ROOT / 'force-app/main/default/lwc'


def read_catalog():
    """The Explore gallery's list: id, title, useCase, clouds, summary, code."""
    src = (LWC / 'silicaCatalog/silicaCatalog.js').read_text()
    js = src + '\nprocess.stdout.write(JSON.stringify({ CATALOG, CLOUDS, USE_CASES }));'
    out = subprocess.run(['node', '--input-type=module', '-'], input=js, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def catalog_id(c):
    return c['tag'].removeprefix('c-silica-')  # page anchors may be shorter


def split_top(text, sep):
    """Split on sep, ignoring separators inside brackets or backticks."""
    parts, depth, tick, cur = [], 0, False, ''
    for ch in text:
        if ch == '`':
            tick = not tick
        elif not tick:
            depth += ch in '([{'
            depth -= ch in ')]}'
        if ch == sep and depth == 0 and not tick:
            parts.append(cur.strip())
            cur = ''
        else:
            cur += ch
    return [p for p in parts + [cur.strip()] if p]


def read_api_notes():
    """component -> (notes per attribute, events and methods) from ARCHITECTURE.md."""
    out = {}
    for line in (ROOT / 'ARCHITECTURE.md').read_text().splitlines():
        cells = [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', line)[1:-1]]
        if len(cells) != 3 or not re.fullmatch(r'`silica\w+`', cells[0]):
            continue
        groups = split_top(cells[2], ';')
        attrs = {}
        for a in split_top(groups[0], ',') if groups else []:
            m = re.match(r'`([\w-]+)`\s*(.*)', a)
            if m:
                attrs[m[1]] = m[2]
        out[cells[0].strip('`')] = (attrs, groups[1:])
    return out


def read_attrs(name):
    """[(attribute, default, comment)] from a component's @api properties."""
    src = (LWC / name / f'{name}.js').read_text()
    fields = dict(re.findall(r'^    (_\w+) = (.+);', src, re.M))
    out = []
    pat = r'(?:/\*\*((?:(?!\*/).)*)\*/\s*)?@api\s+(?:get\s+(\w+)\(\)|(\w+)(?:\s*=\s*([^;]+))?;)'
    for m in re.finditer(pat, src, re.S):
        prop = m[2] or m[3]
        default = m[4] or fields.get(f'_{prop}', '')
        note = re.sub(r'\s*\n\s*\*?\s*', ' ', m[1] or '').strip()
        out.append((re.sub(r'([A-Z])', lambda x: '-' + x[1].lower(), prop), default.strip("'"), note))
    return out


# wording for attributes whose name says nearly everything
ATTR_TEXT = {
    'label': 'Heading, or the name screen readers announce.',
    'heading': 'Heading text.',
    'value': 'The current value.',
    'disabled': 'Greys the control out and ignores input.',
    'required': 'The Flow screen can only continue once this is answered.',
    'read-only': 'Shows the data without its controls.',
    'currency-code': 'ISO currency code, such as `USD` or `INR`.',
    'disable-liquid': 'Turns refraction off for this component (blur stays).',
    'button-label': 'Text on the main button.',
    'button-disabled': 'Disables the main button.',
    'height': 'One CSS length, such as `380px`.',
    'placeholder': 'Hint shown while the field is empty.',
    'min': 'Smallest value allowed.',
    'max': 'Largest value allowed.',
    'busy': 'Shows that work is in progress and blocks repeat clicks.',
    'done-label': 'Text shown when it is finished.',
    'quantity': 'The quantity to show or price.',
    'lettering.text': 'The words to draw.',
    'marquee.reverse': 'Drift the other way.',
    'option-cards.value': 'Value of the chosen option.',
    'quantity-stepper.show-label': 'Shows the label above the control.',
    'rating.value': 'The rating, such as `4.3`.',
    'rating.max': 'Number of stars, up to 10.',
    'rating.editable': 'Lets people choose a rating.',
    'action-button.busy-label': 'Text while `state` is `busy`.',
    'action-button.done-label': 'Text while `state` is `done`.',
    'action-button.error-label': 'Text while `state` is `error`.',
    'ghost-input.rows': 'Height in lines.',
    'checkout-steps.value': 'Value of the current step.',
    'search-bar.loading': 'Shows that suggestions are on their way.',
    'search-bar.value': 'The search text.',
    'facet-filter.value': 'Chosen options: `{ name: [values] }`.',
    'stat.value': 'The number to show.',
    'stat.disable-animation': 'Shows the final number at once.',
    'key-reveal.value': 'The value to mask. It is in the page, so only pass it to people who may see it.',
    'context-meter.limit': 'The total available.',
    'payment-card.holder': 'Name on the card.',
    'payment-card.frozen': 'Shows the card as frozen.',
    'scratch-card.reveal-label': 'Text of the button that reveals without scratching.',
    'flow-choice.multiple': 'Allows more than one choice.',
    'flow-scale.low-label': 'Text at the low end.',
    'flow-scale.high-label': 'Text at the high end.',
    'flow-signature.signature': 'Output: the signature as a PNG data URL.',
    'flow-signature.signed-at': 'Output: when it was signed.',
    'flow-signature.signer-name': 'The typed name, in and out.',
    'flow-nav.steps': 'Names of the steps, in order.',
    'flow-nav.next-label': 'Text of the Next button.',
    'flow-nav.back-label': 'Text of the Back button.',
    'flow-nav.finish-label': 'Text of the Finish button.',
    'sla-timer.target-at': 'When it is due.',
    'sla-timer.paused': 'Stops the clock, for example while waiting for the customer.',
    'deal-path.days-in-stage': 'Days the deal has been in its current stage.',
    'forecast-prism.quota': 'The target. Leave at 0 to hide it.',
    'forecast-prism.closed': 'Amount already closed.',
    'forecast-prism.commit': 'Amount in commit, not counting closed.',
    'forecast-prism.best': 'Amount in best case, not counting the above.',
    'forecast-prism.pipeline': 'Remaining pipeline.',
    'discount-guard.list-price': 'Price before the discount.',
    'discount-guard.max': 'Largest discount, in percent.',
    'bundle-builder.base-price': 'Price before any options.',
    'product-card.show-quantity': 'Adds a quantity stepper.',
    'product-card.show-save': 'Adds a save (heart) button.',
    'product-card.saved': 'Whether the product is saved.',
    'product-gallery.disable-zoom': 'Turns off zoom on hover.',
    'price.price': 'The price to pay.',
    'price.show-savings': 'Shows the saving against `list-price`.',
    'variant-picker.value': 'Chosen options: `{ name: value }`.',
    'cart-item.item': '`{ id, name, imageUrl, url, price, currencyCode, quantity }`, plus `min`, `max` and `step` if you use them.',
    'order-summary.total': 'The amount to pay.',
    'order-summary.total-label': 'Text beside the total.',
    'order-summary.show-promo': 'Adds a promo code field.',
    'order-summary.promo-error': 'Message shown when a code is refused.',
    'order-summary.subtotal': 'Used for the free-delivery progress bar.',
    'quick-order.help-text': 'Instructions above the lines.',
    'quick-order.max-rows': 'Most lines allowed.',
    'degree-map.credits-required': 'Credits needed to graduate.',
}


def rest_of_components(catalog):
    notes = read_api_notes()
    known = {catalog_id(c) for c in COMPONENTS}
    out = []
    for c in catalog['CATALOG']:
        if c['id'] in known:
            continue
        name = 'silica' + ''.join(w.capitalize() for w in c['id'].split('-'))
        hints, more = notes[name]
        attrs = []
        for attr, default, note in read_attrs(name):
            hint = hints.get(attr, '')
            if attr == 'tone':
                note, hint = 'Text colour: `light` for light backgrounds, `dark` for dark ones.', ''
            shape = f'`{hint}`' if hint.startswith(('[', '{')) else hint.strip('()') if hint.startswith('(') and hint.endswith(')') else hint
            note = f'`{note}`' if note.startswith(('[', '{')) and '`' not in note else note
            # the source comment is the fuller one, then the notes, then the shared wording
            text = note or shape or ATTR_TEXT.get(f'{c["id"]}.{attr}') or ATTR_TEXT.get(attr, '–')
            attrs.append((attr, default if default not in ('', '[]', '{}', 'undefined') else '', text))
        out.append(dict(id=c['id'], tag=f'c-silica-{c["id"]}', title=c['title'], summary=c['summary'], example=c['code'], plain_attrs=attrs, more=more))
    return out


def api_table(rows):
    body = ''.join(
        f'<tr><td><code>{esc(n)}</code></td><td>{md(t)}</td><td>{md(d)}</td><td>{md(x)}</td></tr>' for n, t, d, x in rows
    )
    return f'<table class="api"><thead><tr><th>Attribute</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody>{body}</tbody></table>'


def comp_section(c):
    parts = [f'<section class="comp" id="{c["id"]}"><h3><code>&lt;{c["tag"]}&gt;</code> <span>{esc(c["title"])}</span>'
             f'<a class="view" id="view-{catalog_id(c)}" href="demo/#{catalog_id(c)}" target="_blank" rel="noopener" aria-label="View {esc(c["title"])} live">View live ↗</a></h3>']
    parts.append(f'<p>{md(c["summary"])}</p>')
    parts.append(code(c['example']))
    if c.get('js'):
        parts.append(code(c['js'], 'js'))
    if 'attrs' in c:
        parts.append(api_table(c['attrs']))
    else:
        rows = ''.join(f'<tr><td><code>{esc(n)}</code></td><td>{md("`" + d + "`") if d else "–"}</td><td>{md(x)}</td></tr>' for n, d, x in c['plain_attrs'])
        parts.append(f'<table class="api"><thead><tr><th>Attribute</th><th>Default</th><th>Description</th></tr></thead><tbody>{rows}</tbody></table>')
        if c['more']:
            parts.append('<h4>Events, methods and slots</h4><ul>' + ''.join(f'<li>{md(m)}</li>' for m in c['more']) + '</ul>')
    if c.get('events'):
        rows = ''.join(f'<tr><td><code>{esc(n)}</code></td><td>{md(d)}</td><td>{md(w)}</td></tr>' for n, d, w in c['events'])
        parts.append(f'<table class="api"><thead><tr><th>Event</th><th>detail</th><th>When</th></tr></thead><tbody>{rows}</tbody></table>')
    if c.get('methods'):
        rows = ''.join(f'<tr><td><code>{esc(n)}</code></td><td>{md(d)}</td></tr>' for n, d in c['methods'])
        parts.append(f'<table class="api"><thead><tr><th>Method</th><th>What it does</th></tr></thead><tbody>{rows}</tbody></table>')
    if c.get('slots'):
        rows = ''.join(f'<tr><td><code>{esc(n)}</code></td><td>{md(d)}</td></tr>' for n, d in c['slots'])
        parts.append(f'<table class="api"><thead><tr><th>Slot</th><th>Content</th></tr></thead><tbody>{rows}</tbody></table>')
    if c.get('extra'):
        parts.append(c['extra'])
    parts.append('</section>')
    return '\n'.join(parts)


def jpeg_size(path):
    data = path.read_bytes()
    i = 2
    while i < len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xC0, 0xC1, 0xC2):
            h, w = struct.unpack('>HH', data[i + 5:i + 9])
            return w, h
        i += 2 + struct.unpack('>H', data[i + 2:i + 4])[0]
    return 0, 0


def figure(name, caption, cls=''):
    # width/height stop the page from shifting as lazy images load (anchor links land right)
    w, h = jpeg_size(ROOT / 'docs' / 'assets' / 'screenshots' / f'{name}.jpg')
    return (
        f'<figure class="{cls}"><a href="assets/screenshots/{name}.jpg"><img src="assets/screenshots/{name}.jpg" '
        f'width="{w}" height="{h}" alt="{esc(caption)}" loading="lazy"></a><figcaption>{esc(caption)}</figcaption></figure>'
    )


QUICKSTART_HTML = '''
<template>
    <c-silica-theme name="liquid" tone="light">
        <c-silica-backdrop min-height="100%">

            <c-silica-panel padding="large">
                <h2>New opportunity</h2>
                <c-silica-input label="Name" required onchange={handleName}></c-silica-input>
                <c-silica-slider label="Probability" value={probability} show-value unit="%"
                                 onchange={handleProbability}></c-silica-slider>
                <c-silica-button label="Save" variant="prominent" onclick={handleSave}></c-silica-button>
            </c-silica-panel>

            <c-silica-panel>
                <c-silica-datatable key-field="Id" columns={columns} data={opportunities}
                                    selectable page-size="10"></c-silica-datatable>
            </c-silica-panel>

            <c-silica-modal heading="Saved" open={saved} onclose={closeSaved}>
                Your opportunity was created.
                <c-silica-button slot="footer" label="OK" onclick={closeSaved}></c-silica-button>
            </c-silica-modal>

        </c-silica-backdrop>
    </c-silica-theme>
</template>'''

QUICKSTART_JS = '''
import { LightningElement, wire } from 'lwc';
import getOpportunities from '@salesforce/apex/OpportunityController.getOpportunities';

export default class NewDeal extends LightningElement {
    columns = [
        { label: 'Opportunity', fieldName: 'Name', sortable: true },
        { label: 'Amount', fieldName: 'Amount', type: 'currency', sortable: true },
        { label: 'Close date', fieldName: 'CloseDate', type: 'date', sortable: true }
    ];
    opportunities = [];
    probability = 50;
    saved = false;

    @wire(getOpportunities)
    wired({ data }) {
        if (data) this.opportunities = data;
    }

    handleName(event) { this.name = event.detail.value; }
    handleProbability(event) { this.probability = event.detail.value; }

    handleSave() {
        const input = this.template.querySelector('c-silica-input');
        if (input.reportValidity()) this.saved = true;
    }
    closeSaved() { this.saved = false; }
}'''

QUICKSTART_META = '''
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>62.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
        <target>lightning__RecordPage</target>
        <target>lightning__Tab</target>
    </targets>
</LightningComponentBundle>'''


EXAMPLE = ROOT / 'examples/main/default/lwc/opportunityDesk'


def example(ext):
    """The example's real source, so the page always shows the code that runs."""
    return (EXAMPLE / f'opportunityDesk.{ext}').read_text()


def build():
    catalog = read_catalog()
    use_of = {c['id']: c['useCase'] for c in catalog['CATALOG']}
    everything = COMPONENTS + rest_of_components(catalog)
    order = [c['id'] for c in catalog['CATALOG']]
    everything.sort(key=lambda c: order.index(catalog_id(c)))
    groups = [(u, [c for c in everything if use_of[catalog_id(c)] == u]) for u in catalog['USE_CASES']]
    slug = lambda u: 'use-' + re.sub(r'\W+', '-', u.lower())
    total = len(everything)
    clouds = ', '.join(c['label'] for c in catalog['CLOUDS'])
    lwc_names = ', '.join(f'<code>silica{"".join(w.capitalize() for w in catalog_id(c).split("-"))}</code>' for c in everything)
    nav_components = ''.join(
        f'<li><details><summary>{esc(u)}</summary><ul>' + ''.join(f'<li><a href="#{c["id"]}">{esc(c["title"])}</a></li>' for c in cs) + '</ul></details></li>'
        for u, cs in groups
    )
    comp_cards = ''.join(
        f'<h3 id="{slug(u)}">{esc(u)}</h3><div class="cards">' + ''.join(
            f'<a class="card" href="#{c["id"]}"><code>&lt;{c["tag"]}&gt;</code><span>{md(c["summary"].split(". ")[0].rstrip(".") + ".")}</span></a>' for c in cs
        ) + '</div>'
        for u, cs in groups
    )
    comp_sections = ''.join(comp_section(c) for _, cs in groups for c in cs)
    gallery = ''.join(figure(n, cap) for n, cap in SHOTS)
    mobile = ''.join(figure(n, cap, 'phone') for n, cap in MOBILE_SHOTS)
    token_rows = ''.join(f'<tr><td><code>{esc(n)}</code></td><td>{md("`" + d + "`" if d else "")}</td><td>{md(x)}</td></tr>' for n, d, x in TOKENS)
    released = not PKG_ID.startswith('04t_')

    page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Silica UI · Glass components for Salesforce Lightning</title>
<meta name="description" content="Silica UI is a free, open-source library of glass-style Lightning Web Components for Salesforce: frosted blur, liquid refraction, themes, and responsive layouts. Install as an unlocked package.">
<meta property="og:title" content="Silica UI · Glass components for Salesforce Lightning">
<meta property="og:description" content="Frosted, refracting Lightning Web Components. Free unlocked package.">
<meta property="og:image" content="{SITE}assets/screenshots/salesforce-desk.jpg">
<meta property="og:url" content="{SITE}">
<meta name="author" content="Deep Banerjee">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
<header class="hero">
  <div class="blobs" aria-hidden="true"><span></span><span></span><span></span></div>
  <nav class="top glass">
    <a class="brand" href="#top"><img src="assets/favicon.svg" alt="" width="22" height="22"> Silica UI</a>
    <div class="links">
      <a href="#install">Install</a><a href="#components">Components</a><a href="#theming">Theming</a>
      <a href="demo/">Live demo</a><a href="{REPO}">GitHub</a>
    </div>
  </nav>
  <div class="hero-inner" id="top">
    <p class="eyebrow">Lightning Web Components · v{esc(VERSION)} · by <a href="{LINKEDIN}">Deep Banerjee</a></p>
    <h1>Glass components for Salesforce&nbsp;Lightning.</h1>
    <p class="lede">Silica UI gives your Lightning pages clean, frosted surfaces: {total} components for forms, data, commerce, service, sales, Screen Flows and more. Drop them into any LWC; no Apex, no setup, no data access.</p>
    <div class="cta">
      <a class="btn primary" href="#install">Install the package</a>
      <a class="btn" href="demo/">Try the live demo</a>
      <a class="btn" href="{REPO}">View on GitHub</a>
    </div>
    <figure class="hero-shot glass">
      <video controls muted loop playsinline preload="none" width="1440" height="900" poster="assets/video/opportunity-desk.jpg"
             aria-label="A Silica UI page inside Salesforce: searching deals, editing one in a standard record form, saving it, and switching to the Frost look. No sound.">
        <source src="assets/video/opportunity-desk.mp4" type="video/mp4">
        <a href="assets/video/opportunity-desk.mp4">Watch the video</a>
      </video>
      <figcaption>Recorded inside Salesforce with real records. <a href="#example">See the code</a></figcaption>
    </figure>
  </div>
</header>

<div class="layout">
<aside class="side">
  <nav aria-label="Documentation">
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#example">LWC and Silica together</a></li>
      <li><a href="#gallery">Screenshots</a></li>
      <li><a href="#install">Install</a>
        <ul>
          <li><a href="#install-link">Install link</a></li>
          <li><a href="#install-cli">Salesforce CLI</a></li>
          <li><a href="#install-source">From source</a></li>
          <li><a href="#whats-installed">What gets installed</a></li>
          <li><a href="#permissions">Permission set</a></li>
          <li><a href="#upgrade">Upgrade &amp; uninstall</a></li>
        </ul>
      </li>
      <li><a href="#quickstart">Quick start</a></li>
      <li><a href="#components">Components</a><ul>{nav_components}</ul></li>
      <li><a href="#theming">Theming</a></li>
      <li><a href="#backgrounds">Backgrounds &amp; photos</a></li>
      <li><a href="#responsive">Phones &amp; tablets</a></li>
      <li><a href="#support">Browser support</a></li>
      <li><a href="#security">Security</a></li>
      <li><a href="#troubleshooting">Troubleshooting</a></li>
      <li><a href="#development">Development</a></li>
      <li><a href="#license">Licence &amp; credits</a></li>
    </ul>
  </nav>
</aside>

<main>
<section id="features">
  <h2>Features</h2>
  <div class="features">
    <div><h3>Real glass</h3><p>Frosted blur everywhere, plus edge refraction on Chrome and Edge: the background bends at each surface's rim, built from SVG displacement maps sized to every element.</p></div>
    <div><h3>Two looks</h3><p><strong>Liquid</strong> (glossy rim, refraction) and <strong>Frost</strong> (clean and flat, hairline borders). One wrapper switches them.</p></div>
    <div><h3>One calm background</h3><p>A slow, faint animated scene sits behind the glass. Prefer your own wallpaper or photo? Set it and the scene turns off.</p></div>
    <div><h3>Fast with real data</h3><p>Sorting, paging and selecting in a 10,000-row table takes well under a tenth of a second on a laptop.</p></div>
    <div><h3>Built for Lightning</h3><p>Works in Lightning Experience with synthetic shadow and Lightning Web Security, in Experience Cloud and LWR, and in native shadow DOM.</p></div>
    <div><h3>Responsive</h3><p>Tables turn into cards, paginators shrink, tab bars scroll and modals become bottom sheets on phones. Touch targets are 44px.</p></div>
    <div><h3>Accessible</h3><p>Native inputs underneath, keyboard support, focus trapping in the modal, screen reader labels, and the reduced-motion, reduced-transparency and high-contrast settings are respected.</p></div>
    <div><h3>Familiar API</h3><p>Attributes and events follow Salesforce's base components (<code>label</code>, <code>onchange</code>, <code>key-field</code>, <code>columns</code>), so moving a screen over is mostly renaming tags.</p></div>
  </div>
</section>

<section id="example">
  <h2>LWC and Silica together</h2>
  <p>The video above is one Lightning web component, <code>opportunityDesk</code>, running in a Developer Edition org on Salesforce's sample opportunities. Salesforce handles the data, the form and navigation; Silica draws the page. They sit side by side in the same template.</p>
  <table class="api"><thead><tr><th>In the video</th><th>Salesforce does</th><th>Silica does</th></tr></thead><tbody>
    <tr><td>Load the open deals</td><td>GraphQL wire (<code>lightning/uiGraphQLApi</code>), no Apex</td><td><code>c-silica-datatable</code> sorts, pages and draws the rows</td></tr>
    <tr><td>Search and totals</td><td>Plain getters in the component</td><td><code>c-silica-search-bar</code> fires <code>termchange</code>; <code>c-silica-stat</code> counts to the new total</td></tr>
    <tr><td>Click a row to edit</td><td><code>lightning-record-edit-form</code> with the org's own stages, field access and validation rules</td><td><code>c-silica-panel</code> holds the form; <code>rowclick</code> says which record</td></tr>
    <tr><td>Save</td><td>The form's <code>submit()</code>, then <code>refreshGraphQL</code></td><td><code>c-silica-button</code> starts it; <code>c-silica-toast</code> confirms it</td></tr>
    <tr><td>Change the look</td><td>Two properties in Lightning App Builder: the look, and whether users may switch it (off by default, on in the video)</td><td><code>c-silica-theme</code> restyles everything inside it</td></tr>
  </tbody></table>
  <p><code>opportunityDesk.html</code></p>
  {code(example('html'))}
  <p><code>opportunityDesk.js</code></p>
  {code(example('js'), 'js')}
  <details class="more"><summary>opportunityDesk.css</summary>{code(example('css'), 'css')}</details>
  <details class="more"><summary>opportunityDesk.js-meta.xml</summary>{code(example('js-meta.xml'), 'xml')}</details>
  <h3>Try it in your org</h3>
  <p>Install Silica UI first, then deploy the example from the <a href="{REPO}/tree/main/examples/main/default/lwc/opportunityDesk">source on GitHub</a>:</p>
  {code("sf project deploy start --source-dir examples --target-org my-org", 'bash')}
  <p>Open <code>/lightning/cmp/c__opportunityDesk</code> in the org, or drop <strong>Opportunity Desk (Silica example)</strong> on an App or Home page. It shows open opportunities with an amount, and saving changes the real record, so try it in a sandbox or developer org.</p>
</section>

<section id="gallery">
  <h2>Screenshots</h2>
  <p>The first three are the <a href="#example">example below</a> running in Salesforce; the rest are the demo that ships with the package. <a href="demo/">Open the live demo</a> to click through it yourself.</p>
  <div class="gallery">{gallery}</div>
  <h3>On a phone</h3>
  <div class="gallery phones">{mobile}</div>
</section>

<section id="install">
  <h2>Install</h2>
  <p>Silica UI is a free <strong>unlocked package</strong> with no namespace. Components install into your org's default namespace, so you use them as <code>&lt;c-silica-button&gt;</code>, exactly like your own components.</p>
  <div class="facts">
    <div><span>Package</span><strong>Silica UI {esc(VERSION)}</strong></div>
    <div><span>Version ID</span><code>{esc(PKG_ID)}</code></div>
    <div><span>Works in</span><strong>Production, sandbox, Developer Edition, scratch orgs</strong></div>
    <div><span>Needs</span><strong>Lightning Experience, API {esc(API)} or later</strong></div>
    <div><span>Licences</span><strong>None to buy; free, including commercial use</strong></div>
    <div><span>Apex / data access</span><strong>None</strong></div>
  </div>

  <h3 id="install-link">1. Install with a link</h3>
  <ol>
    <li>Sign in to the org as an administrator.</li>
    <li>Open the install link for your org type:
      <div class="cta small">
        <a class="btn primary" href="{PROD_URL}">Production / Developer Edition</a>
        <a class="btn" href="{SANDBOX_URL}">Sandbox</a>
      </div>
      <p class="note">If you use My Domain login, you can also paste <code>/packaging/installPackage.apexp?p0={esc(PKG_ID)}</code> after your org's URL.</p>
    </li>
    <li>Choose <strong>Install for Admins Only</strong> (recommended; the package has no data or Apex, so access only matters for the demo tab) and click <strong>Install</strong>.</li>
    <li>Wait for the confirmation email or the "Installation complete" message (about a minute).</li>
    <li>Optional: assign the <a href="#permissions">Silica Demo Access permission set</a> to see the demo tab.</li>
  </ol>
  {'' if released else '<p class="warn">The package version is being prepared; the install links go live with the first release.</p>'}

  <h3 id="install-cli">2. Install with the Salesforce CLI</h3>
  {code(f"""sf package install --package {PKG_ID} --target-org my-org --wait 10 --security-type AdminsOnly
sf org assign permset --name Silica_Demo_Access --target-org my-org   # optional: the demo tab""", 'bash')}
  <p>Check it worked:</p>
  {code("sf package installed list --target-org my-org", 'bash')}

  <h3 id="install-source">3. Deploy from source</h3>
  <p>Prefer to own the code? Deploy it like any SFDX project. You get the same components, just not tracked as a package.</p>
  {code(f"""git clone {REPO}.git
cd silica-ui-lwc
sf project deploy start --source-dir force-app --target-org my-org
sf org assign permset --name Silica_Demo_Access --target-org my-org   # optional""", 'bash')}

  <h3 id="whats-installed">What gets installed</h3>
  <table class="api"><thead><tr><th>Type</th><th>Name</th><th>Purpose</th></tr></thead><tbody>
    <tr><td>Lightning Web Components ({total})</td><td>{lwc_names}</td><td>The library, for use in your own components.</td></tr>
    <tr><td>Shared modules</td><td><code>silicaUtils</code>, <code>silicaStyles</code>, <code>silicaMotion</code>, <code>silicaControls</code></td><td>Refraction engine, shared styles and motion helpers. Not used directly.</td></tr>
    <tr><td>Lightning Web Component</td><td><code>silicaDemo</code> and its parts (<code>silicaExplore</code>, <code>silicaCatalog</code>, <code>silicaExample</code>, <code>silicaExampleMore</code>, <code>silicaStoreDemo</code>, <code>silicaSceneDemo</code>, <code>silicaDemoData</code>)</td><td>The gallery. Can be dropped on App, Home and Record pages.</td></tr>
    <tr><td>Custom tab</td><td><code>Silica_Demo</code></td><td>Shows the gallery as a tab.</td></tr>
    <tr><td>Permission set</td><td><code>Silica_Demo_Access</code></td><td>Makes the demo tab visible.</td></tr>
    <tr><td>Static resource</td><td><code>silicaPhoto</code></td><td>Default photo for <code>preset="photo"</code> (about 660 KB).</td></tr>
  </tbody></table>
  <p class="note">The package creates no objects, fields, Apex, flows, remote sites or connected apps, and makes no outside calls.</p>

  <h3 id="permissions">Permission set</h3>
  <p><strong>The components need no permissions.</strong> They are UI only: they show whatever data your own component passes them, and they never read or write Salesforce records.</p>
  <p>The single permission set, <strong>Silica Demo Access</strong> (<code>Silica_Demo_Access</code>), only makes the <strong>Silica Demo</strong> tab visible. Assign it to anyone who should see the demo:</p>
  <ul>
    <li><strong>Setup:</strong> Setup → Permission Sets → <em>Silica Demo Access</em> → Manage Assignments → Add Assignment.</li>
    <li><strong>CLI:</strong> <code>sf org assign permset --name Silica_Demo_Access --target-org my-org</code></li>
  </ul>
  <p>Then open the tab from the App Launcher (search "Silica Demo"), or add it to an app's navigation. If it says "Page doesn't exist" right after assigning, open another app and come back: Lightning caches the tab list.</p>

  <h3 id="upgrade">Upgrade &amp; uninstall</h3>
  <ul>
    <li><strong>Upgrade:</strong> install the newer version's link or ID over the old one. From 1.0.0: a backdrop with no <code>preset</code> now shows a scene instead of Aurora (set <code>preset="aurora"</code> to keep it), and tinted glass on dark backgrounds needs <code>tone="dark"</code>. Check the <a href="{REPO}/blob/main/CHANGELOG.md">changelog</a> for changes.</li>
    <li><strong>Uninstall:</strong> Setup → Installed Packages → Silica UI → Uninstall. Salesforce blocks this while any of your own components still use a Silica component; remove those references first.</li>
    <li><strong>Name clashes:</strong> because there's no namespace, installing fails if your org already has a component with the same name (for example your own <code>silicaButton</code>).</li>
  </ul>
</section>

<section id="quickstart">
  <h2>Quick start</h2>
  <p>Use the components inside your own LWC with the <code>c-</code> prefix. There's nothing to import in JavaScript: just add the tags. This is a small starting point; for a complete, working component see <a href="#example">LWC and Silica together</a>.</p>
  <p><code>newDeal.html</code></p>
  {code(QUICKSTART_HTML)}
  <p><code>newDeal.js</code></p>
  {code(QUICKSTART_JS, 'js')}
  <p><code>newDeal.js-meta.xml</code></p>
  {code(QUICKSTART_META, 'xml')}
  <h3>The three layers</h3>
  <table class="api"><thead><tr><th>Layer</th><th>Required?</th><th>What it does</th></tr></thead><tbody>
    <tr><td><code>c-silica-theme</code></td><td>Optional</td><td>Picks the look and tells the glass whether it sits on a light or dark background. Without it you get Liquid.</td></tr>
    <tr><td><code>c-silica-backdrop</code></td><td>Recommended</td><td>Puts a quiet scene or your wallpaper behind the glass. Over a plain white page, glass looks flat and grey.</td></tr>
    <tr><td>Components</td><td>Yes</td><td>Panels, buttons, inputs, table, modal and the rest.</td></tr>
  </tbody></table>
  <p class="note">Coming from base components? <code>lightning-input</code> → <code>c-silica-input</code>, <code>lightning-button</code> → <code>c-silica-button</code>, <code>lightning-datatable</code> → <code>c-silica-datatable</code>. Most attribute names carry over; check each component's table below, especially datatable column types.</p>
</section>

<section id="components">
  <h2>Components</h2>
  <p>{total} components, grouped by what they're for. They suit {esc(clouds)}, and work anywhere Lightning Web Components do. The <a href="demo/">live demo</a> has a searchable gallery under <strong>Explore</strong>.</p>
  <p class="note">They show the data you pass in and fire events; they never read or save records. Check prices, discounts, approvals and anything clinical on the server before you save it.</p>
  {comp_cards}
  {comp_sections}
</section>

<section id="theming">
  <h2>Theming</h2>
  <h3>Looks</h3>
  <table class="api"><thead><tr><th><code>name</code></th><th>Style</th><th>Best on</th></tr></thead><tbody>
    <tr><td><code>liquid</code></td><td>Glossy specular rim, refraction on Chrome and Edge, text adapts to light or dark.</td><td>Any background</td></tr>
    <tr><td><code>frost</code></td><td>Clean, flat frosted glass, hairline borders, no rim or refraction, status dots on badges. Follows <code>tone</code>.</td><td>Any background (set <code>tone</code>)</td></tr>
  </tbody></table>
  <p><strong>Set <code>tone</code> to what's behind the glass.</strong> The default scene and the <code>aurora</code> and <code>ocean</code> wallpapers are light; the <code>night</code> and <code>ember</code> palettes and <code>photo</code> are dark. With your own image, pick whichever matches it.</p>
  <h3>Design tokens</h3>
  <p>Every visual setting is a CSS custom property. Custom properties inherit through shadow DOM, so set them on any ancestor, for example in your component's CSS:</p>
  {code(""":host {
    --silica-accent: #0b5cab;   /* your brand colour */
    --silica-blur: 24px;
    --silica-radius: 16px;
}""", 'css')}
  <table class="api"><thead><tr><th>Token</th><th>Default</th><th>Controls</th></tr></thead><tbody>{token_rows}</tbody></table>
</section>

<section id="backgrounds">
  <h2>Backgrounds &amp; photos</h2>
  <p>Glass shows what's behind it. Wrap your content in <code>c-silica-backdrop</code>: it shows one thing at a time, a quiet animated scene or a wallpaper, never both. Choose a scene with <code>scene</code>, or use a photo instead:</p>
  <ol>
    <li><strong>Per backdrop:</strong> upload the image as a static resource and pass its URL:
      {code("""import MY_PHOTO from '@salesforce/resourceUrl/myPhoto';
// in the template: <c-silica-backdrop preset="photo" image-url={photoUrl}>
photoUrl = MY_PHOTO;""", 'js')}</li>
    <li><strong>Org-wide default:</strong> replace the <code>silicaPhoto</code> static resource with your own image (keep the name). Every <code>preset="photo"</code> without an <code>image-url</code> uses it. A later package upgrade may restore the original, so for a permanent change prefer option 1.</li>
    <li><strong>External images</strong> (an https URL on another site) also need a CSP Trusted Site for that domain with <em>img-src</em> allowed, or Lightning blocks them.</li>
  </ol>
  <p>A dark scrim and soft vignette sit over every photo so text on the glass stays readable.</p>
</section>

<section id="responsive">
  <h2>Phones &amp; tablets</h2>
  <p>Every component works from 320px wide. The table and paginator react to <em>their own</em> width, so they also adapt inside narrow cards on a wide desktop page.</p>
  <table class="api"><thead><tr><th>Component</th><th>When space is tight</th></tr></thead><tbody>
    <tr><td><code>c-silica-datatable</code></td><td>Rows become cards (label/value lines; two columns of fields from 520px), with a Select all + Sort by toolbar. Force a layout with <code>layout="table"</code> or <code>"cards"</code>.</td></tr>
    <tr><td><code>c-silica-paginator</code></td><td>Drops neighbouring page numbers, then shows "4 / 24" between the arrows.</td></tr>
    <tr><td><code>c-silica-segmented-control</code>, <code>c-silica-tab-bar</code></td><td>Scroll sideways (no cut-off labels) and keep the selection in view.</td></tr>
    <tr><td><code>c-silica-modal</code></td><td>Under 480px: a full-width bottom sheet clear of the iPhone home bar.</td></tr>
    <tr><td><code>c-silica-backdrop</code>, <code>c-silica-panel</code></td><td>Less padding under 480px.</td></tr>
    <tr><td>Inputs and controls</td><td>On touch screens: 44px targets, and 16px input text so iPhones don't zoom in.</td></tr>
  </tbody></table>
</section>

<section id="support">
  <h2>Browser support</h2>
  <table class="api"><thead><tr><th>Browser</th><th>Blur &amp; tint</th><th>Edge refraction</th></tr></thead><tbody>
    <tr><td>Chrome, Edge, Brave, Arc, Opera (desktop &amp; Android)</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Safari (macOS, iOS), Salesforce mobile app on iPhone</td><td>Yes</td><td>No, plain frosted glass</td></tr>
    <tr><td>Firefox</td><td>Yes</td><td>No, plain frosted glass</td></tr>
  </tbody></table>
  <p>Refraction is detected at runtime and switched off where it isn't supported. It also turns off when the user's system asks for reduced transparency. <strong>Reduce motion</strong> stops the animations; <strong>increased contrast</strong> strengthens borders and fills.</p>
  <h3>Platforms</h3>
  <ul>
    <li>Lightning Experience (synthetic shadow) with Lightning Web Security or Lightning Locker.</li>
    <li>Experience Cloud (Aura and LWR sites) and LWC Open Source (native shadow).</li>
  </ul>
</section>

<section id="security">
  <h2>Security</h2>
  <ul>
    <li><strong>No data access.</strong> No Apex, no wire adapters, no record access: the components only display what you pass them.</li>
    <li><strong>No outside calls.</strong> Nothing is fetched or sent anywhere. The demo's "choose your own photo" stays in the browser and is never uploaded.</li>
    <li><strong>No HTML injection.</strong> All text goes through LWC templates, which escape it. There is no <code>innerHTML</code>; the only DOM built by hand is the SVG refraction filter, from numbers only.</li>
    <li><strong>Style values are validated.</strong> <code>min-height</code> and <code>max-height</code> must be a single CSS length, and <code>image-url</code> must be an https/http URL, a relative path or a <code>data:image</code> URL. Anything else is dropped, so attribute values can't inject CSS.</li>
    <li><strong>Lightning Web Security compatible.</strong> Components only touch their own template, plus <code>canvas</code> and SVG, which LWS allows.</li>
  </ul>
  <p>Found a vulnerability? Please report it privately; see <a href="{REPO}/blob/main/SECURITY.md">SECURITY.md</a>.</p>
</section>

<section id="troubleshooting">
  <h2>Troubleshooting</h2>
  <dl class="faq">
    <dt>The glass looks flat and grey.</dt>
    <dd>There's nothing colourful behind it. Wrap the components in <code>c-silica-backdrop</code>, or put them over an image.</dd>
    <dt>No blur at all inside one container.</dt>
    <dd>A parent with <code>opacity</code>, <code>filter</code>, <code>mask</code> or <code>clip-path</code> stops <code>backdrop-filter</code> from seeing the page behind it. Remove the property from the ancestor, or move the glass outside it.</dd>
    <dt>No refraction, only blur.</dt>
    <dd>Refraction needs Chrome or Edge. It's also off with <code>disable-liquid</code>, <code>--silica-liquid: 0</code>, the Frost look, or the system's "reduce transparency" setting.</dd>
    <dt>The Silica Demo tab says "Page doesn't exist".</dt>
    <dd>Assign the Silica Demo Access permission set, then open another app and come back so Lightning reloads its tab list.</dd>
    <dt>I changed something and still see the old version.</dt>
    <dd>Lightning caches component code. Reload the page. During development, turn off Setup → Session Settings → "Enable secure and persistent browser caching to improve performance", or turn on debug mode for your user.</dd>
    <dt>My form doesn't submit when I click a <code>type="submit"</code> button.</dt>
    <dd>Buttons inside shadow DOM can't submit a form outside it. Handle <code>click</code> and validate with <code>reportValidity()</code> instead.</dd>
    <dt>My table has tens of thousands of rows.</dt>
    <dd>Set <code>page-size</code> so only one page is drawn. Past about 10,000 rows, use <code>external-sort</code> and load one page at a time from Apex.</dd>
    <dt>Is it slow?</dt>
    <dd>Blur is drawn by the GPU, but it isn't free. Avoid dozens of blurred surfaces on one screen, and use <code>disable-liquid</code> on long lists. Checkboxes and radios skip blur on purpose.</dd>
  </dl>
</section>

<section id="development">
  <h2>Development</h2>
  <p>Run the components outside Salesforce, no org needed:</p>
  {code(f"""git clone {REPO}.git && cd silica-ui-lwc
npm install
npm run preview        # http://localhost:5178 (native and synthetic shadow)""", 'bash')}
  <table class="api"><thead><tr><th>Path</th><th>Contents</th></tr></thead><tbody>
    <tr><td><code>force-app/main/default/lwc/</code></td><td>The components (the package source).</td></tr>
    <tr><td><code>preview/</code></td><td>Local preview harness (rollup + LWC compiler).</td></tr>
    <tr><td><code>examples/</code></td><td>Example components that use Silica with standard LWC. Not part of the package.</td></tr>
    <tr><td><code>org-tests/</code></td><td>Test pages and browser tests that run in a scratch org. Not part of the package.</td></tr>
    <tr><td><code>docs/</code></td><td>This site, including the live demo.</td></tr>
    <tr><td><code>tools/</code></td><td>Screenshot and site build scripts.</td></tr>
    <tr><td><code>ARCHITECTURE.md</code></td><td>How the layers, refraction and theming work.</td></tr>
  </tbody></table>
  <p>Issues and pull requests are welcome on <a href="{REPO}">GitHub</a>.</p>
</section>

<section id="license">
  <h2>Licence &amp; credits</h2>
  <p>Silica UI is designed and developed by <strong>Deep Banerjee</strong> (<a href="https://github.com/antimatter01">GitHub</a> · <a href="{LINKEDIN}">LinkedIn</a>).</p>
  <p>It is free under the <a href="{REPO}/blob/main/LICENSE">MIT licence</a>. In plain words:</p>
  <ul>
    <li><strong>Free to use</strong>, for personal and commercial work, including paid client projects and products.</li>
    <li><strong>Free to change and share.</strong> Keep the copyright and licence notice with any copy.</li>
    <li><strong>No warranty, at your own risk.</strong> It is provided "as is". If something breaks, the author is not liable for any damage or loss. Test it in a sandbox before you use it in production.</li>
  </ul>
  <p class="note">This is a summary; the licence file is what applies.</p>
  <p>Default photo: "Milky way and mountains reflected in a serene lake" by Pascal Debrunner on <a href="https://unsplash.com/photos/HUYPJupBvwE">Unsplash</a>, under the Unsplash License.</p>
  <p class="note">Silica UI is an independent open-source project and is not affiliated with or endorsed by Salesforce or Apple. Salesforce and Lightning are trademarks of Salesforce, Inc.</p>
</section>
</main>
</div>

<footer class="foot"><p>Silica UI {esc(VERSION)} · Developed by <a href="{LINKEDIN}">Deep Banerjee</a> · <a href="{REPO}">GitHub</a> · <a href="demo/">Live demo</a></p></footer>
<script>
(function () {{
  // plays while it is on screen; people who ask for less motion start it themselves
  var v = document.querySelector('.hero-shot video');
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var paused = false, auto = false;
  v.addEventListener('pause', function () {{ if (!auto) paused = true; auto = false; }});
  v.addEventListener('play', function () {{ paused = false; }});
  new IntersectionObserver(function (e) {{
    if (e[0].isIntersecting) {{ if (!paused) v.play().catch(function () {{}}); }}
    else if (!v.paused) {{ auto = true; v.pause(); }}
  }}, {{ threshold: 0.35 }}).observe(v);
}})();
document.querySelectorAll('pre.code .copy').forEach(function (b) {{
  b.addEventListener('click', function () {{
    var text = b.parentElement.querySelector('code').innerText;
    navigator.clipboard.writeText(text).then(function () {{
      b.textContent = 'Copied'; setTimeout(function () {{ b.textContent = 'Copy'; }}, 1400);
    }});
  }});
}});
</script>
</body>
</html>
'''
    # tables scroll sideways on small screens inside a wrapper, and stay full width otherwise
    page = page.replace('<table class="api">', '<div class="tw"><table class="api">').replace('</table>', '</table></div>')
    OUT.write_text(page)
    print(f'wrote {OUT.relative_to(ROOT)} (package {PKG_ID})')


if __name__ == '__main__':
    build()
