import type { Translate } from 'ui-kit';
import { Button, Container, Eyebrow, Heading, Image, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'How it works',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'tone', type: 'select', label: 'Background', options: ['tint', 'page', 'brand'], default: 'tint' },
    {
      id: 'steps', type: 'list', label: 'Steps', max: 5,
      item: [
        { id: 'image', type: 'image', label: 'Photo' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'cta_label', type: 'text', label: 'Button label' },
    { id: 'cta_href', type: 'url', label: 'Button link', default: '#buy' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Step = { image?: { url: string; alt?: string; focal?: { x: number; y: number } }; title?: string; text?: string };
type Props = {
  t: Translate; eyebrow?: string; heading?: string; intro?: string; tone?: string; steps?: Step[]; cta_label?: string; cta_href?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// The merchant's steps in order, as a numbered list: each a card with its big step number (01, 02…) in the brand color,
// an optional photo, a title and a line; a button under them (to the buy box by default). Five steps stand as three and
// two, never one alone under four. The drawn number is hidden from screen readers, which hear "Step 1: <title>" (Store
// text) instead. Nothing until the merchant writes a step.
export default function HowItWorks({ t, eyebrow, heading, intro, tone = 'tint', steps = [], cta_label, cta_href, ...colours }: Props) {
  const shown = steps.filter((s) => s && (s.title || s.text));
  if (!shown.length) return null;
  const brand = tone === 'brand';
  const cols = shown.length === 4 ? 4 : shown.length === 2 ? 2 : 3;
  return (
    <section
      className={brand ? 'uk-tone--accent' : undefined}
      style={{ padding: 'var(--uk-section-lg) 0', background: brand ? undefined : tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours, brand ? 'accent' : 'page') }}
    >
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, marginBottom: 'var(--uk-space-7)' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <ol className={`uk-grid uk-grid--${cols}`} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {shown.map((s, i) => (
            <li key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', overflowWrap: 'anywhere', alignContent: 'start', gap: 'var(--uk-space-4)', padding: 'var(--uk-space-5)', borderRadius: 'var(--uk-radius-lg)', background: brand ? 'rgba(255, 255, 255, .1)' : 'var(--uk-color-surface)' }}>
              <span aria-hidden="true" style={{ fontFamily: 'var(--uk-font-heading)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-accent)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.image ? (
                <span className="uk-media" style={{ aspectRatio: '4 / 3', borderRadius: 'var(--uk-radius-md)' }}>
                  <Image src={s.image.url} focal={s.image.focal} alt={s.image.alt ?? ''} width={800} height={600} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 360px" />
                </span>
              ) : null}
              <div>
                {s.title ? <h3 className="uk-heading uk-heading--sm" style={{ marginBottom: 'var(--uk-space-2)' }}><span className="uk-visually-hidden">{`${t('landing.step', { number: i + 1 })}: `}</span>{s.title}</h3> : null}
                {s.text ? <p style={{ margin: 0, color: brand ? 'var(--uk-color-on-accent-muted)' : 'var(--uk-color-text-muted)' }}>{s.text}</p> : null}
              </div>
            </li>
          ))}
        </ol>
        {cta_label ? (
          <div style={{ marginTop: 'var(--uk-space-7)', textAlign: 'center' }}>
            <Button href={cta_href} variant={brand ? 'inverse' : 'primary'}>{cta_label}</Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
