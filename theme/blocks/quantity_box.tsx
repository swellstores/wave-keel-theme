import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, ProductQuantity, sectionProduct } from 'ui-kit';

// The quantity box: only for a product with quantity prices (so the shopper can act on them), or always.
export const schema = {
  label: 'Quantity',
  icon: 'block',
  fields: [
    { id: 'show', type: 'select', label: 'Show it', options: ['with quantity prices', 'always'], default: 'with quantity prices' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; show?: string };

export default function QuantityBox({ t, site, section, show }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const tiers = Array.isArray(item.tiers) && item.tiers.length > 0 && !!item.price && !!t('landing.tiers');
  if (show !== 'always' && !tiers) return null;
  return (
    <ProductQuantity
      product={item} label={t('common.quantity')}
      pricesHidden={pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })}
    />
  );
}
