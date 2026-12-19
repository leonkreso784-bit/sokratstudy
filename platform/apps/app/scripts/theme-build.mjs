// Pure DTCG -> {light, dark, space, radius, type}. Used by gen-theme.mjs and its test.
const camel = (k) => k.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const entries = (g) => Object.entries(g).filter(([k]) => !k.startsWith('$'));
const px = (v) => (typeof v === 'object' ? v.value : parseFloat(v));

const KEYS = ['primary', 'primaryFill', 'primaryPressed', 'onPrimary', 'background', 'surface', 'ink', 'secondary', 'hairline', 'urgent', 'stale', 'sample'];

export function buildTokens(dtcg) {
  const hex = Object.fromEntries(entries(dtcg.color).map(([k, v]) => [k, v.$value.hex]));
  const need = (k) => {
    if (!(k in hex)) throw new Error(`missing colour token: ${k}`);
    return hex[k];
  };
  const light = {
    primary: need('primary'),
    primaryFill: need('primary'),
    primaryPressed: need('primary-pressed'),
    onPrimary: need('on-primary'),
    background: need('background'),
    surface: need('surface'),
    ink: need('ink'),
    secondary: need('secondary'),
    hairline: need('hairline'),
    urgent: need('urgent'),
    stale: need('stale'),
    sample: need('sample'),
  };
  const dark = {
    primary: need('primary-text-dark'),
    primaryFill: need('primary-fill-dark'),
    primaryPressed: need('primary-pressed-dark'),
    onPrimary: need('on-primary-dark'),
    background: need('background-dark'),
    surface: need('surface-dark'),
    ink: need('ink-dark'),
    secondary: need('secondary-dark'),
    hairline: need('hairline-dark'),
    urgent: need('urgent-dark'),
    stale: need('stale-dark'),
    sample: need('sample-dark'),
  };
  const type = Object.fromEntries(
    entries(dtcg.typography).map(([k, v]) => [camel(k), { size: px(v.$value.fontSize), weight: String(v.$value.fontWeight) }]),
  );
  return {
    light,
    dark,
    space: Object.fromEntries(entries(dtcg.spacing).map(([k, v]) => [camel(k), px(v.$value)])),
    radius: Object.fromEntries(entries(dtcg.rounded).map(([k, v]) => [camel(k), px(v.$value)])),
    type,
  };
}

export { KEYS };
