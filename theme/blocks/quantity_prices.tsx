import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, sectionProduct } from 'ui-kit';

// The product's quantity prices (Swell's guest tiers, from 2 units): the one-unit price first, then each tier's price
// per unit. Nothing for a product without tiers.
export const schema = { label: 'Quantity prices', icon: 'tag', fields: [] } as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext };

export default function QuantityPrices({ t, site, section }: Props) {
  const item = sectionProduct(section);
  const tiers = item && Array.isArray(item.tiers) && item.price && t('landing.tiers') ? item.tiers : [];
  if (!item || !tiers.length || pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })) return null;
  const qty = (min: number, max: number | null) => (max === min ? String(min) : max === null ? t('landing.tier_from', { min }) : t('landing.tier_range', { min, max }));
  return (
    <table className="kh-tiers">
      <caption style={{ captionSide: 'top', paddingBottom: 'var(--uk-space-2)', textAlign: 'start', fontSize: 'var(--uk-text-sm)', fontWeight: 700, color: 'var(--uk-color-heading)' }}>{t('landing.tiers')}</caption>
      <tbody>
        <tr><th scope="row">{qty(1, tiers[0].min - 1)}</th><td>{item.price ? t('landing.tier_each', { price: item.price.formatted }) : null}</td></tr>
        {tiers.map((tier, i) => (
          <tr key={i}><th scope="row">{qty(tier.min, tier.max)}</th><td>{t('landing.tier_each', { price: tier.price.formatted })}</td></tr>
        ))}
      </tbody>
    </table>
  );
}
