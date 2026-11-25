import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Eyebrow, Heading, Icon, sectionProduct } from 'ui-kit';

// The buy box's heading: the merchant's small line, the product's name (the page's h1 on its own product page and on
// the home page), its rating from a reviews app (linking to the reviews section, #reviews) and the pitch (the
// merchant's, else the product's summary). Nothing outside a product section.
export const schema = {
  label: 'Name and pitch',
  icon: 'text',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Small line above the name' },
    { id: 'claim', type: 'textarea', label: 'Short pitch under the name (empty: the start of the product\'s description)' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; eyebrow?: string; claim?: string };

export default function HeroHeading({ t, site, section, eyebrow, claim }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const kind = site?.page.kind;
  const own = kind === 'product' && item.url === site?.page.path;
  const rating = item.rating && item.rating.count > 0 && t('product.rating') ? item.rating : null;
  const pitch = claim || item.summary;
  return (
    <div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading level={own || kind === 'home' ? 1 : 2} size="xl">{item.name}</Heading>
      {rating ? (
        <p style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, margin: '0 0 var(--uk-space-3)', fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>
          <span aria-hidden="true" style={{ display: 'inline-flex', gap: 2, color: 'var(--uk-color-highlight)' }}>
            {Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={18} />)}
          </span>
          <a href="#reviews" style={{ color: 'inherit', textUnderlineOffset: 3 }}>{t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}</a>
        </p>
      ) : null}
      {pitch ? <p style={{ margin: 0, fontSize: 'var(--uk-text-lg)', lineHeight: 1.5, color: 'var(--uk-color-text-muted)' }}>{pitch}</p> : null}
    </div>
  );
}
