import type { ProductList, SectionContext, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, productFormId, quickAddable, sectionProduct } from 'ui-kit';

// Add-on checkboxes in the buy box (refills, accessories: the product's cross-sells by default): each ticked one goes
// into the cart with the product. Only products that add in one click, never the product itself, at most two.
export const schema = {
  label: 'Add-ons',
  icon: 'cart',
  fields: [
    { id: 'products', type: 'product_list', label: 'Add-ons', help: 'The product\'s cross-sells.', max: 2, default: { from: 'cross_sells', limit: 2 } },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; products?: ProductList | null };

export default function AddOns({ t, site, section, products }: Props) {
  const item = sectionProduct(section);
  const hidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  if (!item || hidden) return null;
  const list = (Array.isArray(products?.items) ? products.items : []).filter((a) => a && typeof a.id === 'string' && a.id !== item.id && quickAddable(a)).slice(0, 2);
  if (!list.length) return null;
  const form = productFormId(item);
  return (
    <fieldset className="uk-option uk-addons">
      {t('product.addons') ? <legend className="uk-label">{t('product.addons')}</legend> : null}
      {list.map((a) => (
        <label key={a.id} className="uk-check">
          <input type="checkbox" name="addon" form={form} value={a.id} />
          <span>{(a.price ? t('product.addon', { name: a.name, price: a.price.formatted }) : '') || a.name}</span>
        </label>
      ))}
    </fieldset>
  );
}
