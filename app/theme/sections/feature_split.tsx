import { Button, Container, Eyebrow, Heading, Icon, Image, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Feature with photo',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'text', type: 'textarea', label: 'Text' },
    {
      id: 'points', type: 'list', label: 'Checklist', max: 6,
      item: [{ id: 'text', type: 'text', label: 'Point' }],
      default: [],
    },
    { id: 'cta_label', type: 'text', label: 'Button label' },
    { id: 'cta_href', type: 'url', label: 'Button link', default: '#buy' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'image_side', type: 'select', label: 'Photo side', options: ['right', 'left'], default: 'right' },
    { id: 'art', type: 'select', label: 'Without a photo: the theme\'s artwork', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background colour' },
    { id: 'text_colour', type: 'color', label: 'Text colour' },
    { id: 'accent_colour', type: 'color', label: 'Accent colour' },
  ],
} as const;

type Props = {
  eyebrow?: string; heading?: string; text?: string; points?: { text?: string }[]; cta_label?: string; cta_href?: string; image?: { url: string; alt?: string };
  image_side?: string; art?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// A photo beside the merchant's heading, text and a checklist of short points (each ticked in the brand colour), with a
// button (to the buy box by default). Stacked on a phone, the photo first: the photo leads in the markup, and a
// right-hand photo is placed by the grid's direction (each side set back to left-to-right inside). Use several with the
// photo on alternating sides for a long landing page. Without a photo the theme's artwork fills its place (unless
// hidden). Nothing until the merchant writes a heading or text.
export default function FeatureSplit({ eyebrow, heading, text, points = [], cta_label, cta_href, image, image_side = 'right', art = 'show', tone = 'page', ...colours }: Props) {
  if (!heading && !text) return null;
  const shown = points.filter((p) => p && p.text);
  const left = image_side === 'left';
  const photo = image ? (
    <div className="uk-media" style={{ direction: 'ltr', aspectRatio: '5 / 4', borderRadius: 'var(--uk-radius-lg)' }}>
      <Image src={image.url} alt={image.alt ?? ''} width={1200} height={960} sizes="(max-width: 900px) 100vw, 580px" />
    </div>
  ) : art !== 'hide' ? (
    // the theme's artwork (Design: art) fills a media box that holds only a drawing
    <div className="uk-media" style={{ direction: 'ltr', aspectRatio: '5 / 4', borderRadius: 'var(--uk-radius-lg)' }}>
      <svg viewBox="0 0 5 4" aria-hidden="true" />
    </div>
  ) : null;
  const words = (
    <div style={{ direction: 'ltr' }}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {heading ? <Heading>{heading}</Heading> : null}
      {text ? <Text size="lg" tone="muted">{text}</Text> : null}
      {shown.length ? (
        <ul style={{ display: 'grid', gap: 'var(--uk-space-3)', margin: 'var(--uk-space-5) 0 0', padding: 0, listStyle: 'none' }}>
          {shown.map((p, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontWeight: 600, color: 'var(--uk-color-heading)' }}>
              <span style={{ display: 'inline-grid', placeItems: 'center', flex: 'none', width: 26, height: 26, marginTop: 1, borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-accent)', color: 'var(--uk-color-on-accent)' }}>
                <Icon name="check" size={16} />
              </span>
              {p.text}
            </li>
          ))}
        </ul>
      ) : null}
      {cta_label ? <div style={{ marginTop: 'var(--uk-space-6)' }}><Button href={cta_href}>{cta_label}</Button></div> : null}
    </div>
  );
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {photo ? (
          <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 88px)', alignItems: 'center', direction: left ? 'ltr' : 'rtl' }}>
            {photo}
            {words}
          </div>
        ) : <div style={{ maxWidth: 720 }}>{words}</div>}
      </Container>
    </section>
  );
}
