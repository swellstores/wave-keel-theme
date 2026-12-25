import { Container, Eyebrow, Heading, Image, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Before and after',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'pairs', type: 'list', label: 'Pairs of photos', max: 3,
      item: [
        { id: 'before', type: 'image', label: 'Before' },
        { id: 'after', type: 'image', label: 'After' },
        { id: 'before_label', type: 'text', label: 'Before label', default: 'Before' },
        { id: 'after_label', type: 'text', label: 'After label', default: 'After' },
        { id: 'caption', type: 'text', label: 'Caption' },
      ],
      default: [],
    },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['square', 'portrait', 'landscape'], default: 'square' },
    { id: 'note', type: 'text', label: 'Small print under the photos' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Photo = { url: string; alt?: string; focal?: { x: number; y: number } };
type Pair = { before?: Photo; after?: Photo; before_label?: string; after_label?: string; caption?: string };
type Props = {
  eyebrow?: string; heading?: string; intro?: string; pairs?: Pair[]; shape?: string; note?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// three pairs: two beside each other, the third in the middle under them
export const styles = `
@media (min-width: 781px) { & .kb-pairs--3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } & .kb-pairs--3 > :last-child { grid-column: 1 / -1; justify-self: center; width: calc((100% - var(--uk-space-7)) / 2); } }
`;

const RATIO: Record<string, string> = { square: '1 / 1', portrait: '4 / 5', landscape: '4 / 3' };

// The merchant's own results: up to three pairs of photos side by side, each photo with its label on a pill (Before /
// After by default, or "Day 1" / "Day 30"), the pair's caption under it and the merchant's small print under them all
// (results vary, a real customer, …). Side by side on a phone too, so the two stay comparable. Only pairs with both
// photos show; nothing without one.
export default function BeforeAfter({ eyebrow, heading, intro, pairs = [], shape = 'square', note, tone = 'page', ...colours }: Props) {
  const shown = pairs.filter((p) => p && p.before && p.after);
  if (!shown.length) return null;
  const ratio = RATIO[shape] ?? RATIO.square;
  const photo = (img: Photo, label: string | undefined) => (
    <figure style={{ position: 'relative', margin: 0 }}>
      <div className="uk-media" style={{ aspectRatio: ratio, borderRadius: 'var(--uk-radius-md)' }}>
        <Image src={img.url} focal={img.focal} alt={img.alt ?? ''} width={800} height={800} sizes="(max-width: 900px) 50vw, 300px" />
      </div>
      {label ? (
        <figcaption style={{ position: 'absolute', insetInlineStart: 10, top: 10, padding: '4px 12px', borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-bg)', fontSize: 'var(--uk-text-xs)', fontWeight: 700, color: 'var(--uk-color-heading)' }}>
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <ul className={shown.length === 3 ? 'kb-pairs--3' : undefined} style={{ display: 'grid', overflowWrap: 'anywhere', gridTemplateColumns: shown.length === 3 ? undefined : `repeat(auto-fit, minmax(min(100%, ${shown.length > 1 ? 340 : 480}px), 1fr))`, gap: 'var(--uk-space-7)', maxWidth: shown.length > 1 ? undefined : 760, margin: '0 auto', padding: 0, listStyle: 'none' }}>
          {shown.map((p, i) => (
            <li key={i}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--uk-space-2)' }}>
                {photo(p.before as Photo, p.before_label)}
                {photo(p.after as Photo, p.after_label)}
              </div>
              {p.caption ? <p style={{ margin: 'var(--uk-space-3) 0 0', fontWeight: 600, textAlign: 'center', color: 'var(--uk-color-heading)' }}>{p.caption}</p> : null}
            </li>
          ))}
        </ul>
        {note ? <p style={{ maxWidth: 720, margin: 'var(--uk-space-6) auto 0', fontSize: 'var(--uk-text-xs)', textAlign: 'center', color: 'var(--uk-color-text-muted)' }}>{note}</p> : null}
      </Container>
    </section>
  );
}
