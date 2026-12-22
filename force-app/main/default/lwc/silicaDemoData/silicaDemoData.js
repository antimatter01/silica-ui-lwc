/** Made-up products and drawings for the demo. */
export const art = (bg, shape) =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="${bg}"/><ellipse cx="200" cy="322" rx="112" ry="13" fill="#000" opacity=".1"/>${shape}</svg>`
    )}`;
export const SHAPES = {
    lamp: (c) => `<path d="M140 316h120M200 312V214l-52-62" stroke="#33343f" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M92 158l84-78 34 58z" fill="${c}"/><circle cx="148" cy="152" r="13" fill="#fff3c4"/>`,
    bottle: (c) => `<rect x="152" y="132" width="96" height="190" rx="26" fill="${c}"/><rect x="170" y="86" width="60" height="50" rx="10" fill="#33343f"/><rect x="166" y="156" width="13" height="136" rx="6" fill="#fff" opacity=".35"/>`,
    mug: (c) => `<path d="M262 192h20a34 34 0 0 1 0 76h-22" stroke="${c}" stroke-width="17" fill="none"/><path d="M126 160h140v122a38 38 0 0 1-38 38h-64a38 38 0 0 1-38-38z" fill="${c}"/><ellipse cx="196" cy="160" rx="70" ry="13" fill="#4a3026"/>`,
    notebook: (c) => `<rect x="118" y="88" width="170" height="232" rx="14" fill="${c}"/><rect x="118" y="88" width="30" height="232" rx="12" fill="#000" opacity=".18"/><rect x="252" y="88" width="9" height="232" fill="#fff" opacity=".6"/>`,
    headset: (c) => `<path d="M112 236v-28a88 88 0 0 1 176 0v28" stroke="#33343f" stroke-width="16" fill="none"/><rect x="92" y="216" width="50" height="88" rx="24" fill="${c}"/><rect x="258" y="216" width="50" height="88" rx="24" fill="${c}"/>`,
    chair: (c) => `<rect x="136" y="82" width="128" height="124" rx="28" fill="${c}"/><rect x="122" y="216" width="156" height="34" rx="17" fill="${c}"/><path d="M200 250v42M146 318l54-26 54 26" stroke="#33343f" stroke-width="13" stroke-linecap="round" fill="none"/>`
};
const p = (id, name, sku, kind, brand, color, bg, rest) => ({
    id,
    name,
    sku,
    kind,
    brand,
    imageUrl: art(bg, SHAPES[kind](color)),
    imageAlt: name,
    currencyCode: 'USD',
    ...rest
});
export const PRODUCTS = [
    p('p1', 'Arc task lamp', 'LMP-204', 'lamp', 'Northlight', '#e4572e', '#f3e6da', { category: 'Lighting', price: 84, listPrice: 105, rating: 4.6, reviewCount: 212, stock: 140, badge: 'Contract price' }),
    p('p2', 'Steel bottle 750 ml', 'BTL-750', 'bottle', 'Fieldline', '#2f7f79', '#dcebe7', { category: 'Kitchen', price: 18.5, rating: 4.8, reviewCount: 1043, stock: 960, unit: 'each', min: 6, step: 6 }),
    p('p3', 'Studio headset', 'HDS-11', 'headset', 'Northlight', '#4457c4', '#e0e4f5', { category: 'Audio', price: 129, listPrice: 149, rating: 4.3, reviewCount: 88, stock: 7 }),
    p('p4', 'Stoneware mug', 'MUG-032', 'mug', 'Fieldline', '#d49b2a', '#f5ecd7', { category: 'Kitchen', price: 12, rating: 4.7, reviewCount: 530, stock: 412 }),
    p('p5', 'Grid notebook A5', 'NTB-A5G', 'notebook', 'Paperworks', '#8a3b52', '#f1dfe4', { category: 'Stationery', price: 9.75, rating: 4.5, reviewCount: 356, stock: 0 }),
    p('p6', 'Mesh office chair', 'CHR-880', 'chair', 'Paperworks', '#4b6a45', '#e2eadf', { category: 'Furniture', price: 312, rating: 4.1, reviewCount: 64, stock: 23 })
];
export const COLORS = { teal: ['#2f7f79', '#dcebe7'], rust: ['#c2512f', '#f5e3da'], ink: ['#2c3350', '#e0e3ee'] };
export const TIERS = [
    { min: 6, price: 18.5 },
    { min: 48, price: 16.9 },
    { min: 144, price: 15.2 }
];

/** A wide banner image for the carousel. */
export function scene(a, b, kind) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="420" fill="url(#g)"/><circle cx="900" cy="200" r="210" fill="#fff" opacity=".12"/><g transform="translate(690 -10)">${SHAPES[kind]('#fff')}</g></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
