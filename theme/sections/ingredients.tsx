import type { ProductData } from 'ui-kit';
import { Container, Eyebrow, Heading, Image, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Ingredients and specs',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'image', type: 'image', label: 'Photo beside the list' },
    {
      id: 'items', type: 'list', label: 'What\'s inside', max: 12,
      item: [
        { id: 'image', type: 'image', label: 'Photo' },
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'amount', type: 'text', label: 'Amount or value' },
        { id: 'text', type: 'textarea', label: 'Why it\'s there' },
      ],
      default: [],
    },
    { id: 'product', type: 'product', label: 'Product whose attributes to list', default: 'current' },
    { id: 'show_attributes', type: 'select', label: 'The product\'s attributes as specs', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Item = { image?: { url: string; alt?: string; focal?: { x: number; y: number } }; name?: string; amount?: string; text?: string };
type Props = {
  eyebrow?: string; heading?: string; intro?: string; image?: { url: string; alt?: string; focal?: { x: number; y: number } }; items?: Item[]; product?: ProductData | null; show_attributes?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// What's inside: the merchant's items (an ingredient, a material, a part), each with an optional round photo, its name,
// its amount and a line on why it's there; then the product's own visible attributes as a spec list (Swell's data, not
// typed in again). An optional photo sits beside it all. Nothing without an item or an attribute.
export default function Ingredients({ eyebrow, heading, intro, image, items = [], product, show_attributes = 'show', tone = 'page', ...colours }: Props) {
  const shown = items.filter((it) => it && (it.name || it.text));
  const item = product && typeof product === 'object' ? product : null;
  const specs = show_attributes === 'hide' || !item ? [] : item.attributes.filter((a) => a.values.length);
  if (!shown.length && !specs.length) return null;
  const body = (
    <div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {heading ? <Heading>{heading}</Heading> : null}
      {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
      {shown.length ? (
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: 'var(--uk-space-5)', margin: 'var(--uk-space-6) 0 0', padding: 0, listStyle: 'none' }}>
          {shown.map((it, i) => (
            <li key={i} style={{ display: 'grid', gridTemplateColumns: it.image ? '56px minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: 'var(--uk-space-4)', alignItems: 'start' }}>
              {it.image ? (
                <span className="uk-media" style={{ width: 56, height: 56, borderRadius: 'var(--uk-radius-pill)' }}>
                  <Image src={it.image.url} focal={it.image.focal} alt={it.image.alt ?? ''} width={112} height={112} sizes="56px" />
                </span>
              ) : null}
              <div>
                <p style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 10px', margin: '0 0 4px' }}>
                  {it.name ? <span style={{ fontWeight: 700, color: 'var(--uk-color-heading)' }}>{it.name}</span> : null}
                  {it.amount ? <span style={{ padding: '1px 10px', borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-accent-soft)', fontSize: 'var(--uk-text-xs)', fontWeight: 700, color: 'var(--uk-color-heading)' }}><bdi>{it.amount}</bdi></span> : null}
                </p>
                {it.text ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{it.text}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {specs.length ? (
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))', gap: 0, margin: 'var(--uk-space-6) 0 0', borderTop: '1px solid var(--uk-color-line)' }}>
          {specs.map((a) => (
            <div key={a.id} style={{ padding: 'var(--uk-space-4) 0', paddingInlineEnd: 'var(--uk-space-4)', borderBottom: '1px solid var(--uk-color-line)' }}>
              <dt style={{ fontSize: 'var(--uk-text-xs)', color: 'var(--uk-color-text-muted)' }}>{a.name}</dt>
              <dd style={{ margin: '4px 0 0', fontWeight: 700, color: 'var(--uk-color-heading)' }}><bdi>{a.values.join(', ')}</bdi></dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {image ? (
          <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: 'var(--uk-space-8)', alignItems: 'start' }}>
            <div className="uk-media" style={{ aspectRatio: '4 / 5', borderRadius: 'var(--uk-radius-lg)' }}>
              <Image src={image.url} focal={image.focal} alt={image.alt ?? ''} width={1000} height={1250} sizes="(max-width: 900px) 100vw, 520px" />
            </div>
            {body}
          </div>
        ) : body}
      </Container>
    </section>
  );
}
