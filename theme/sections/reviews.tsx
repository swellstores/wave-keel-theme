import type { ProductData, Translate } from 'ui-kit';
import { AppEmbed, Container, Eyebrow, Heading, sectionColours, Stars, Text } from 'ui-kit';

// Swell's storefront API doesn't expose its native product reviews (verified 2026-11-13), so reviews come from a
// reviews app: the rating the platform reads into the product (product.rating) and the app's own widget (its list, its form).
export const schema = {
  label: 'Reviews',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'app', type: 'text', label: 'Reviews app', help: 'Its id, for example from the app\'s page.' },
    { id: 'block', type: 'text', label: 'Reviews app widget', help: 'The widget\'s id.' },
    { id: 'tone', type: 'select', label: 'Background', options: ['tint', 'page'], default: 'tint' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

// The summary's stars: filled, the empty ones (and a half star's other half) faint.
export const styles = `
& .kr-summary .uk-stars { gap: 3px; color: var(--uk-color-highlight); }
& .kr-summary .uk-stars > svg { stroke: none; }
& .kr-summary .uk-stars > svg[fill="none"], & .kr-summary .uk-star-half > g { fill: currentColor; opacity: .25; }
`;

type Props = {
  t: Translate; product?: ProductData | null; eyebrow?: string; heading?: string; intro?: string; app?: string; block?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const APP_ID = /^[a-z0-9_-]{1,40}$/;
const BLOCK_ID = /^[a-z0-9_]{1,40}$/;

// #reviews (the hero's rating links here): the heading, then the product's rating as a big average with its stars and
// count (Store text "product.rating"), beside the reviews app's widget, which gets the product's id and slug. Only what
// exists shows: no rating and no app means no section at all; never a made-up review, rating or count.
export default function Reviews({ t, product, eyebrow, heading, intro, app, block, tone = 'tint', ...colours }: Props) {
  const item = product && typeof product === 'object' ? product : null;
  const rating = item?.rating && item.rating.count > 0 ? item.rating : null;
  const widget = item && app && block && APP_ID.test(app) && BLOCK_ID.test(block) ? { app, block } : null;
  if (!rating && !widget) return null;
  const average = rating ? Math.round(rating.average * 10) / 10 : 0;
  const summary = rating ? (
    <div className="kr-summary" style={{ display: 'grid', gap: 'var(--uk-space-2)', justifyItems: 'start' }}>
      <span style={{ fontFamily: 'var(--uk-font-heading)', fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', color: 'var(--uk-color-heading)' }} aria-hidden="true">
        {average.toFixed(1)}
      </span>
      <Stars average={rating.average} size={22} />
      <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{t('product.rating', { average: String(average), count: String(rating.count) })}</p>
    </div>
  ) : null;
  return (
    <section id="reviews" style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, scrollMarginTop: 24, ...sectionColours(colours), '--uk-color-highlight': colours.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: widget ? 'minmax(0, 1fr) minmax(0, 2fr)' : 'minmax(0, 1fr)', gap: 'var(--uk-space-8)', alignItems: 'start' }}>
          <div>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text tone="muted">{intro}</Text> : null}
            {summary ? <div style={{ marginTop: heading || intro ? 'var(--uk-space-6)' : 0 }}>{summary}</div> : null}
          </div>
          {widget && item ? <AppEmbed app={widget.app} block={widget.block} props={{ product_id: item.id, product_slug: item.slug }} minHeight={320} /> : null}
        </div>
      </Container>
    </section>
  );
}
