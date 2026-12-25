import { Button, Container, Eyebrow, Image, sectionColours } from 'ui-kit';

export const schema = {
  label: 'Brand statement',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'statement', type: 'textarea', label: 'Statement' },
    { id: 'text', type: 'textarea', label: 'Text under it' },
    { id: 'cta_label', type: 'text', label: 'Button label' },
    { id: 'cta_href', type: 'url', label: 'Button link', default: '#buy' },
    { id: 'image', type: 'image', label: 'Photo beside it' },
    { id: 'tone', type: 'select', label: 'Background', options: ['brand', 'ink', 'tint', 'page'], default: 'brand' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

type Props = {
  eyebrow?: string; statement?: string; text?: string; cta_label?: string; cta_href?: string; image?: { url: string; alt?: string; focal?: { x: number; y: number } }; tone?: string;
  background_colour?: string; text_colour?: string;
};

// One big sentence in a full-width color field, with an optional line, button and photo beside it: the theme's
// alternating color fields. tone brand (default) is the brand color with light words; ink the same light-on-dark band
// on the theme's ink; tint and page are light. The merchant's words; nothing until they write the statement.
export default function BrandStatement({ eyebrow, statement, text, cta_label, cta_href, image, tone = 'brand', ...colours }: Props) {
  if (!statement) return null;
  const dark = tone === 'brand' || tone === 'ink';
  const words = (
    <div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <p style={{ margin: 0, fontFamily: 'var(--uk-font-heading)', fontSize: image ? 'clamp(2rem, 4.4vw, 3.5rem)' : 'clamp(2.25rem, 5.6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.035em', textWrap: 'balance', color: dark ? 'var(--uk-color-on-accent)' : 'var(--uk-color-heading)' }}>
        {statement}
      </p>
      {text ? <p style={{ maxWidth: 620, margin: 'var(--uk-space-5) 0 0', marginInline: image ? undefined : 'auto', fontSize: 'var(--uk-text-lg)', color: dark ? 'var(--uk-color-on-accent-muted)' : 'var(--uk-color-text-muted)' }}>{text}</p> : null}
      {cta_label ? <div style={{ marginTop: 'var(--uk-space-6)' }}><Button href={cta_href} variant={dark ? 'inverse' : 'primary'}>{cta_label}</Button></div> : null}
    </div>
  );
  return (
    <section
      className={dark ? 'uk-tone--accent' : undefined}
      style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'ink' ? 'var(--uk-color-ink)' : tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours, dark ? 'accent' : 'page') }}
    >
      <Container align={image ? undefined : 'center'}>
        {image ? (
          <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: 'var(--uk-space-8)', alignItems: 'center' }}>
            {words}
            <div className="uk-media" style={{ aspectRatio: '1 / 1', borderRadius: 'var(--uk-radius-lg)' }}>
              <Image src={image.url} focal={image.focal} alt={image.alt ?? ''} width={1200} height={1200} sizes="(max-width: 900px) 100vw, 520px" />
            </div>
          </div>
        ) : <div style={{ maxWidth: 980, margin: '0 auto' }}>{words}</div>}
      </Container>
    </section>
  );
}
