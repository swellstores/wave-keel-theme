import { Container, Image, sectionColours } from 'ui-kit';

export const schema = {
  label: 'Press logos',
  fields: [
    { id: 'heading', type: 'text', label: 'Small heading, e.g. As featured in' },
    {
      id: 'logos', type: 'list', label: 'Logos', max: 8,
      item: [
        { id: 'image', type: 'image', label: 'Logo' },
        { id: 'name', type: 'text', label: 'Name', help: 'Read when the logo can\'t be seen.' },
        { id: 'href', type: 'url', label: 'Link to the article' },
      ],
      default: [],
    },
    { id: 'quote', type: 'textarea', label: 'Quote from the press' },
    { id: 'quote_source', type: 'text', label: 'Who said it' },
    { id: 'logo_colour', type: 'select', label: 'Logo color', options: ['muted', 'original'], default: 'muted' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

// Muted logos are gray and a little faded; one in a link takes its own colors back on hover and keyboard focus.
export const styles = `
& .kp-logo--muted { filter: grayscale(1); opacity: .7; }
& a:focus-visible .kp-logo--muted { filter: none; opacity: 1; }
@media (hover: hover) {
  & a:hover .kp-logo--muted { filter: none; opacity: 1; }
}
@media (prefers-reduced-motion: no-preference) {
  & .kp-logo { transition: filter .25s ease, opacity .25s ease; }
}
`;

type Logo = { image?: { url: string; alt?: string }; name?: string; href?: string };
type Props = { heading?: string; logos?: Logo[]; quote?: string; quote_source?: string; logo_colour?: string; background_colour?: string; text_colour?: string };

// The merchant's press mentions: an optional quote with its source, then a row of logo uploads (gray and quiet by
// default, in their own colors if chosen), each linking to its article when there is one. A logo without an image shows
// its name in type. Nothing until the merchant adds a logo or a quote.
export default function PressLogos({ heading, logos = [], quote, quote_source, logo_colour = 'muted', ...colours }: Props) {
  const shown = logos.filter((l) => l && (l.image || l.name));
  if (!shown.length && !quote) return null;
  const muted = logo_colour !== 'original';
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', ...sectionColours(colours) }}>
      <Container>
        {quote ? (
          <figure style={{ maxWidth: 820, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            <blockquote style={{ margin: 0, fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-heading-md)', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em', color: 'var(--uk-color-heading)', textWrap: 'balance' }}>
              <p style={{ margin: 0 }}>{`“${quote}”`}</p>
            </blockquote>
            {quote_source ? <figcaption style={{ marginTop: 'var(--uk-space-4)', fontSize: 'var(--uk-text-sm)', fontWeight: 600, color: 'var(--uk-color-text-muted)' }}>{quote_source}</figcaption> : null}
          </figure>
        ) : null}
        {shown.length ? (
          <div style={{ textAlign: 'center' }}>
            {heading ? <h2 style={{ margin: '0 0 var(--uk-space-5)', fontSize: 'var(--uk-text-xs)', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--uk-color-text-muted)' }}>{heading}</h2> : null}
            <ul style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--uk-space-6) clamp(24px, 5vw, 56px)', margin: 0, padding: 0, listStyle: 'none' }}>
              {shown.map((l, i) => {
                const mark = l.image ? (
                  <span className={muted ? 'kp-logo kp-logo--muted' : 'kp-logo'} style={{ display: 'block', width: 'clamp(96px, 12vw, 140px)' }}>
                    <Image src={l.image.url} alt={l.name || l.image.alt || ''} sizes="140px" />
                  </span>
                ) : (
                  <span style={{ fontFamily: 'var(--uk-font-heading)', fontSize: 'var(--uk-text-lg)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--uk-color-text-muted)' }}>{l.name}</span>
                );
                return <li key={i}>{l.href ? <a href={l.href} style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>{mark}</a> : mark}</li>;
              })}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
