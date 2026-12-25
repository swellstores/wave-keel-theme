import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Image, periodText, Price } from 'ui-kit';

// A buy bar that stays at the bottom of the window, for long product pages: the product's photo, name and price, its
// subscription plans as pills, and the button. It shows the same product as the hero (the page's own on a product page;
// a picked one on the home page). Put it last in the page's sections: it comes to rest there, above the footer, so it
// covers neither the end of the page's content nor the footer.
export const schema = {
  label: 'Sticky buy bar',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'show_plans', type: 'select', label: 'Subscription plans as pills', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Color', options: ['page', 'brand', 'ink'], default: 'page' },
  ],
} as const;

// The section itself sticks, within the page's content (a fixed bar hid the footer's last line for good); in a very short
// window (a browser zoomed in, a phone on its side) it stays in its place, or it would take a third of what shows.
// Phones and small tablets only (Theme settings: Sticky buy bar): hidden on wider screens, at ui-kit's phone breakpoint.
export const styles = `
& { position: sticky; bottom: 0; z-index: 40; }
@media (max-height: 400px) { & { position: relative; bottom: auto; } }
@media (min-width: 901px) {
  & .ks-phones { display: none; }
}
`;

type Props = { t: Translate; site?: SiteInfo; product?: ProductData | null; show_plans?: string; tone?: string };

// The bar adds to the cart itself when the product needs no choice (no options): one form posting to /cart/add, sent by
// the platform script like any add (the drawer opens). With plans, the pills choose the plan (each with its price, its
// renewal length and Swell's saving against the one-time price: "Save 15%"), the main button subscribes
// and, when the product is also sold once, a quiet second button buys it once (each button sends its own purchase type).
// A trial-only product adds its trial. A product with options links to the hero's buy box (#buy) instead, so the shopper
// chooses there. Nothing without a product, or when it can't be bought at all.
// The store's buying choices (Theme settings) apply: the bar on every screen, on phones only or off; Buy once first
// (the main button adds it once, and a quiet one subscribes to the first plan, so no plan pills a one-time button would
// ignore); and the plans' saving badges.
export default function StickyBuy({ t, site, product, show_plans = 'show', tone = 'page' }: Props) {
  const settings = site?.theme_settings ?? {};
  const item = product && typeof product === 'object' ? product : null;
  if (!item || !item.price || settings.sticky_bar === 'off') return null;
  const purchase = item.purchase ?? { standard: false, subscription: null, trial: null };
  const plans = purchase.subscription && Array.isArray(purchase.subscription.plans) ? purchase.subscription.plans : [];
  const options = Array.isArray(item.options) ? item.options : [];
  const variants = Array.isArray(item.variants) ? item.variants : [];
  const current = item.selected ?? null;
  const buyable = current ? current.available : variants.length ? variants.some((v) => v.available) : item.available;
  // a product that can't be bought gets no bar: it would hold the screen with nothing to do (the hero says sold out)
  if (!buyable) return null;
  const quick = options.length === 0 && item.bundle_choices !== true; // (a bundle's sizes are chosen in the hero)
  const onceFirst = settings.purchase_default === 'standard' && purchase.standard;
  const showPills = quick && plans.length > 0 && show_plans !== 'hide' && !onceFirst;
  const phones = settings.sticky_bar === 'phones' ? 'ks-phones' : undefined;
  const onlyPlans = plans.length > 0 && !purchase.standard;
  const price = onlyPlans ? plans[0].price : current?.price ?? item.price;
  const compare = onlyPlans ? null : current ? current.compare_at : item.compare_at;
  // the bar's colors: the page's, the brand color's (light words) or the ink's (the page color on dark)
  const brand = tone === 'brand';
  const ink = tone === 'ink';
  const bg = brand ? 'var(--uk-color-accent-strong)' : ink ? 'var(--uk-color-ink)' : 'var(--uk-color-bg)';
  const fg = brand ? 'var(--uk-color-on-accent)' : ink ? 'var(--uk-color-bg)' : 'var(--uk-color-ink)';
  const muted = brand ? 'var(--uk-color-on-accent-muted)' : ink ? 'var(--uk-color-line-strong)' : 'var(--uk-color-text-muted)';
  const fill = brand || ink ? fg : 'var(--uk-color-accent)';
  const label = brand || ink ? bg : 'var(--uk-color-on-accent)';
  const pills = showPills ? (
    <fieldset style={{ display: 'flex', gap: 'var(--uk-space-2)', minWidth: 0, margin: 0, padding: 0, border: 0, overflowX: 'auto', scrollbarWidth: 'none' }}>
      <legend className="uk-visually-hidden">{t('product.subscribe')}</legend>
      {plans.map((pl, i) => (
        <label key={pl.id} className="uk-choice" style={{ flex: 'none' }}>
          <input type="radio" name="purchase_option[plan_id]" value={pl.id} defaultChecked={i === 0} />
          <span style={{ whiteSpace: 'nowrap', minHeight: 36, borderColor: 'var(--uk-color-line)' }}>
            {pl.name}
            <span style={{ marginInlineStart: 6, opacity: 0.8 }}>{[pl.price.formatted, periodText(pl.interval_count, pl.interval, site?.locale)].filter(Boolean).join(' · ')}</span>
            {pl.savings && settings.plan_savings !== false && t('product.save') ? (
              <span style={{ marginInlineStart: 8, padding: '2px 8px', borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-accent-soft)', color: 'var(--uk-color-accent-strong)', fontSize: 'var(--uk-text-xs)', fontWeight: 700 }}>
                {t('product.save', { percent: pl.savings })}
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </fieldset>
  ) : quick && plans.length ? <input type="hidden" name="purchase_option[plan_id]" value={plans[0].id} /> : null;
  // The photo shows only where there's room (at least 560 px): its width and its space after it come out of a clamp
  // that is 0 below that and full above it, so a phone keeps the bar's width for the name and the buttons without a
  // media query.
  const info = (
    <div style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
      {item.image ? (
        <span className="uk-media" style={{ flex: 'none', width: 'clamp(0px, calc((100vw - 560px) * 1000), 48px)', height: 48, marginInlineEnd: 'clamp(0px, calc((100vw - 560px) * 1000), 12px)', borderRadius: 'var(--uk-radius-sm)' }}>
          <Image image={item.image} alt="" width={96} height={96} sizes="48px" />
        </span>
      ) : null}
      <span style={{ display: 'grid', minWidth: 0, lineHeight: 1.3 }}>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 700, color: 'var(--uk-color-heading)' }}>{item.name}</span>
        <span style={{ fontSize: 'var(--uk-text-sm)', fontWeight: 600 }}><Price price={price} compare={compare} labels={{ was: t('product.was'), now: t('product.now') }} /></span>
      </span>
    </div>
  );
  let action;
  if (!quick) {
    action = <a className="uk-button uk-button--primary" href="#buy" style={{ minHeight: 44, padding: '0 22px' }}>{t('product.choose')}</a>;
  } else if (plans.length) {
    // the quiet choice (a link-styled button) first, the main one last
    action = onceFirst ? (
      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--uk-space-3)', flex: 'none' }}>
        <button type="submit" name="purchase_option[type]" value="subscription" className="uk-link" style={{ padding: 0, border: 0, background: 'none', color: 'inherit', font: 'inherit', fontSize: 'var(--uk-text-sm)', textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' }}>{t('product.subscribe')}</button>
        <button type="submit" name="purchase_option[type]" value="standard" className="uk-button uk-button--primary" style={{ minHeight: 44, padding: '0 22px' }}>{t('product.add_to_cart')}</button>
      </span>
    ) : (
      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--uk-space-3)', flex: 'none' }}>
        {purchase.standard ? (
          <button type="submit" name="purchase_option[type]" value="standard" className="uk-link" style={{ padding: 0, border: 0, background: 'none', color: 'inherit', font: 'inherit', fontSize: 'var(--uk-text-sm)', textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' }}>{t('landing.buy_once')}</button>
        ) : null}
        <button type="submit" name="purchase_option[type]" value="subscription" className="uk-button uk-button--primary" style={{ minHeight: 44, padding: '0 22px' }}>{t('product.subscribe')}</button>
      </span>
    );
  } else {
    action = (
      <button type="submit" name="purchase_option[type]" value={purchase.standard || !purchase.trial ? 'standard' : 'trial'} className="uk-button uk-button--primary" style={{ minHeight: 44, padding: '0 22px' }}>
        {purchase.standard || !purchase.trial ? t('product.add_to_cart') : t('product.trial')}
      </button>
    );
  }
  // One row: the product left, the button right; the plan pills (when shown) on a second row, scrolling sideways
  // when they don't fit. The bar's colors go in --bar-* here and become the ui-kit tokens one level in, so a token
  // never reads itself (the ink tone paints the ink as the ground).
  const row = (
    <div style={{ display: 'grid', gap: 'var(--uk-space-2)', width: '100%', maxWidth: 'var(--uk-container-wide)', margin: '0 auto', padding: '10px clamp(16px, 4vw, var(--uk-gutter))', '--uk-color-bg': 'var(--bar-bg)', '--uk-color-ink': 'var(--bar-fg)', '--uk-color-heading': 'var(--bar-fg)', '--uk-color-text-muted': 'var(--bar-muted)', '--uk-color-outline': 'var(--bar-muted)', '--uk-color-line': 'var(--bar-muted)', '--uk-color-accent': 'var(--bar-fill)', '--uk-color-on-accent': 'var(--bar-label)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--uk-space-4)' }}>
        <div style={{ flex: '1 1 0', minWidth: 0 }}>{info}</div>
        <div style={{ display: 'flex', alignItems: 'center', flex: 'none' }}>{action}</div>
      </div>
      {pills}
    </div>
  );
  // (animation: the section's children rise into view with the lively motion; a bar that is always in view doesn't)
  return quick ? (
    <form method="post" action="/cart/add" data-site-form="cart-add" aria-label={item.name} className={phones} style={{ animation: 'none', borderTop: '1px solid var(--uk-color-line)', boxShadow: '0 -10px 30px rgba(16, 13, 36, .08)', background: bg, color: fg, '--bar-bg': bg, '--bar-fg': fg, '--bar-muted': muted, '--bar-fill': fill, '--bar-label': label }}>
      <input type="hidden" name="product_id" value={item.id} />
      {current ? <input type="hidden" name="variant_id" value={current.id} /> : null}
      {row}
    </form>
  ) : (
    <div role="region" aria-label={item.name} className={phones} style={{ animation: 'none', borderTop: '1px solid var(--uk-color-line)', boxShadow: '0 -10px 30px rgba(16, 13, 36, .08)', background: bg, color: fg, '--bar-bg': bg, '--bar-fg': fg, '--bar-muted': muted, '--bar-fill': fill, '--bar-label': label }}>{row}</div>
  );
}
