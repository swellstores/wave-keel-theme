import type { IconName } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Benefits',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['icons', 'numbers'], default: 'icons' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint', 'brand'], default: 'page' },
    {
      id: 'items', type: 'list', label: 'Benefits', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', help: 'For the icons layout.', options: ['sparkle', 'leaf', 'droplet', 'shield', 'heart', 'clock', 'check', 'star', 'gift', 'box', 'globe', 'truck', 'return', 'weight', 'ruler'], default: 'sparkle' },
        { id: 'value', type: 'text', label: 'Big figure', help: 'For the numbers layout. For example, 99%.' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Item = { icon?: IconName; value?: string; title?: string; text?: string };
type Props = { eyebrow?: string; heading?: string; intro?: string; layout?: string; tone?: string; items?: Item[]; background_colour?: string; text_colour?: string; accent_colour?: string };

// The merchant's own claims, up to four across (one alone stands in the middle). icons: each under an icon in a soft brand-color circle. numbers: each
// under its big figure in the brand color (the merchant's own figures; none is made up). tone brand paints the band in
// the brand color with light words, tint in the muted band color. Nothing until the merchant writes a benefit.
export const styles = `
& li h3 { max-width: 100%; }
`;

export default function Benefits({ eyebrow, heading, intro, layout = 'icons', tone = 'page', items = [], ...colours }: Props) {
  const shown = items.filter((it) => it && (it.title || it.text || it.value));
  if (!shown.length) return null;
  const brand = tone === 'brand';
  const numbers = layout === 'numbers';
  const cols = shown.length === 4 ? 4 : shown.length < 3 ? shown.length : 3;
  return (
    <section
      className={brand ? 'uk-tone--accent' : undefined}
      style={{ padding: 'var(--uk-section-md) 0', background: brand ? undefined : tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours, brand ? 'accent' : 'page') }}
    >
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <ul className={`uk-grid uk-grid--${cols}`} style={{ '--uk-columns': cols === 1 ? '1' : undefined, margin: 0, padding: 0, listStyle: 'none', textAlign: 'center' }}>
          {shown.map((it, i) => (
            <li key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', overflowWrap: 'anywhere', justifyItems: 'center', alignContent: 'start', gap: 'var(--uk-space-3)' }}>
              {numbers ? (
                it.value ? <span style={{ maxWidth: '100%', fontFamily: 'var(--uk-font-heading)', fontSize: it.value.length > 7 ? 'clamp(2rem, 4vw, 3rem)' : 'clamp(3rem, 7vw, 4.75rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-accent)' }}>{it.value}</span> : null
              ) : (
                <span style={{ display: 'inline-grid', placeItems: 'center', width: 64, height: 64, borderRadius: 'var(--uk-radius-pill)', background: brand ? 'rgba(255, 255, 255, .14)' : 'var(--uk-color-accent-soft)', color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-accent)' }}>
                  <Icon name={it.icon ?? 'sparkle'} size={28} />
                </span>
              )}
              {it.title ? <Heading level={3}>{it.title}</Heading> : null}
              {it.text ? <p style={{ maxWidth: 340, margin: 0, color: brand ? 'var(--uk-color-on-accent-muted)' : 'var(--uk-color-text-muted)' }}>{it.text}</p> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
