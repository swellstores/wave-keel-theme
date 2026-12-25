import { Container, Eyebrow, Heading, Image, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Customer quotes',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'quotes', type: 'list', label: 'Quotes from your customers', help: 'Use quotes only with the customer\'s permission.', max: 6,
      item: [
        { id: 'quote', type: 'textarea', label: 'Quote' },
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'detail', type: 'text', label: 'Detail, e.g. a customer since 2024' },
        { id: 'photo', type: 'image', label: 'Photo' },
      ],
      default: [],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint', 'brand'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Quote = { quote?: string; name?: string; detail?: string; photo?: { url: string; alt?: string; focal?: { x: number; y: number } } };
type Props = { eyebrow?: string; heading?: string; intro?: string; quotes?: Quote[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string };

// Quotes the merchant collected from real customers, as cards: the quote, then the customer's photo, name and detail.
// No stars and no counts: ratings come from a reviews app (the Reviews section), never typed in. A new section has no
// quotes and shows nothing until the merchant adds one.
export default function CustomerQuotes({ eyebrow, heading, intro, quotes = [], tone = 'page', ...colours }: Props) {
  const shown = quotes.filter((q) => q && q.quote);
  if (!shown.length) return null;
  const brand = tone === 'brand';
  const cols = shown.length === 1 ? 2 : shown.length === 2 || shown.length === 4 ? 2 : 3;
  return (
    <section
      className={brand ? 'uk-tone--accent' : undefined}
      style={{ padding: 'var(--uk-section-lg) 0', background: brand ? undefined : tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours, brand ? 'accent' : 'page') }}
    >
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <ul className={`uk-grid uk-grid--${cols}`} style={{ margin: shown.length === 1 ? '0 auto' : 0, maxWidth: shown.length === 1 ? 720 : undefined, padding: 0, listStyle: 'none', gridTemplateColumns: shown.length === 1 ? 'minmax(0, 1fr)' : undefined }}>
          {shown.map((q, i) => (
            <li key={i}>
              <figure style={{ display: 'grid', alignContent: 'space-between', gap: 'var(--uk-space-5)', height: '100%', margin: 0, padding: 'var(--uk-space-6)', borderRadius: 'var(--uk-radius-lg)', background: brand ? 'rgba(255, 255, 255, .1)' : tone === 'tint' ? 'var(--uk-color-surface)' : 'var(--uk-color-muted-bg)' }}>
                <blockquote style={{ margin: 0 }}>
                  <p style={{ margin: 0, fontSize: 'var(--uk-text-lg)', fontWeight: 600, lineHeight: 1.45, color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-heading)' }}>{`“${q.quote}”`}</p>
                </blockquote>
                {q.name || q.detail ? (
                  <figcaption style={{ display: 'flex', alignItems: 'center', gap: 'var(--uk-space-3)' }}>
                    {q.photo ? (
                      <span className="uk-media" style={{ flex: 'none', width: 44, height: 44, borderRadius: 'var(--uk-radius-pill)' }}>
                        <Image src={q.photo.url} focal={q.photo.focal} alt="" width={88} height={88} sizes="44px" />
                      </span>
                    ) : null}
                    <span style={{ display: 'grid', fontSize: 'var(--uk-text-sm)' }}>
                      {q.name ? <span style={{ fontWeight: 700, color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-heading)' }}>{q.name}</span> : null}
                      {q.detail ? <span style={{ color: brand ? 'var(--uk-color-on-accent-muted)' : 'var(--uk-color-text-muted)' }}>{q.detail}</span> : null}
                    </span>
                  </figcaption>
                ) : null}
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
