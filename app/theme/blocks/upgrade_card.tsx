import type { ProductList, SectionContext, Translate } from 'ui-kit';
import { SellList, sectionProduct } from 'ui-kit';

// The upgrade card: the product's up-sells (Swell's), with one-click add where there's nothing to choose, under the
// merchant's heading and line. Nothing without up-sells other than the product itself.
export const schema = {
  label: 'Upgrade card',
  icon: 'grid',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', help: 'The product\'s up-sells.', max: 3, default: { from: 'up_sells', limit: 2 } },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Upgrade your kit' },
    { id: 'text', type: 'text', label: 'Line' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; products?: ProductList | null; heading?: string; text?: string };

export default function UpgradeCard({ t, section, products, heading, text }: Props) {
  const own = sectionProduct(section)?.id;
  const items = Array.isArray(products?.items) ? products.items.filter((x) => x && x.id !== own) : [];
  if (!products || !items.length) return null;
  return (
    <div style={{ display: 'grid', gap: 'var(--uk-space-3)', padding: 'var(--uk-space-4)', border: '1px solid var(--uk-color-line-strong)', borderRadius: 'var(--uk-radius-md)' }}>
      {heading ? <h2 style={{ margin: 0, fontSize: 'var(--uk-text-xs)', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--uk-color-accent-text, var(--uk-color-accent))' }}>{heading}</h2> : null}
      {text ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{text}</p> : null}
      <SellList list={{ ...products, items }} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: (average, count) => t('product.rated', { average, count }) }} sizes="64px" />
    </div>
  );
}
