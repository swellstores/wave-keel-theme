import type { ReactElement } from 'react';
import type { IconName, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, ProductForm, RichText, sectionColours, SellList } from 'ui-kit';

// The landing page's first screen: the product's photos beside its buy box. Everything about the product comes from the
// store (name, photos, price, options, stock, purchase options, rating); the fields are the merchant's own words and
// promises. On a product page it shows that page's product; on the home page the merchant picks one.
export const schema = {
  label: 'Product hero',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'eyebrow', type: 'text', label: 'Small line above the name' },
    { id: 'claim', type: 'textarea', label: 'Short pitch under the name (empty: the start of the product\'s description)' },
    { id: 'description', type: 'select', label: 'Full description under the buy box (tab: folded)', options: ['tab', 'show', 'hide'], default: 'tab' },
    {
      id: 'details', type: 'list', label: 'Tabs on every product, e.g. how to use, shipping', max: 6,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'show_quantity', type: 'select', label: 'Quantity box', options: ['hide', 'show'], default: 'hide' },
    { id: 'gallery', type: 'select', label: 'Photos', options: ['left', 'right'], default: 'left' },
    { id: 'height', type: 'select', label: 'Height (screen: the sticky bar shows once the hero scrolls away)', options: ['screen', 'content'], default: 'screen' },
    {
      id: 'points', type: 'list', label: 'Promises under the button', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'return', 'shield', 'leaf', 'clock', 'check', 'heart', 'gift', 'droplet', 'sparkle'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'addons', type: 'product_list', label: 'Add-on checkboxes: the product\'s cross-sells', max: 2, default: { from: 'cross_sells', limit: 2 } },
    { id: 'upsells', type: 'product_list', label: 'Upgrade card: the product\'s up-sells', max: 3, default: { from: 'up_sells', limit: 2 } },
    { id: 'upgrade_heading', type: 'text', label: 'Upgrade card: heading', default: 'Upgrade your kit' },
    { id: 'upgrade_text', type: 'text', label: 'Upgrade card: line' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
  blocks: { types: ['text'], max: 4 },
} as const;

// The gallery's two layouts, the thumbnails' states and the buy box's quantity tiers (section styles: scoped to this
// section, colors by token). Wide: one large photo (the rest are the thumbnails'); up to 900 px: every photo in a
// strip that scrolls sideways and snaps, a little of the next one showing, the thumbnails hidden.
export const styles = `
& .kh-slides { display: grid; margin: 0; padding: 0; list-style: none; }
& .kh-more { display: none; }
& .kh-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: var(--uk-space-2); margin: 0; padding: 0; list-style: none; }
& .kh-thumbs a { outline: 2px solid transparent; outline-offset: 2px; }
& .kh-thumbs a[aria-current="true"] { outline-color: var(--uk-color-accent); }
& .kh-tiers { width: 100%; border-collapse: collapse; font-size: var(--uk-text-sm); }
& .kh-tiers th, & .kh-tiers td { padding: 6px 0; border-top: 1px solid var(--uk-color-line); text-align: left; }
& .kh-tiers td:last-child { text-align: right; font-weight: 700; color: var(--uk-color-heading); }
@media (hover: hover) {
  & .kh-thumbs a:hover { outline-color: var(--uk-color-line-strong); }
  & .kh-thumbs a[aria-current="true"]:hover { outline-color: var(--uk-color-accent); }
}
@media (max-width: 900px) {
  & .kh-slides--many { grid-auto-flow: column; grid-auto-columns: 86%; gap: var(--uk-space-3); overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: none; margin-inline: calc(var(--uk-gutter) * -1); padding-inline: var(--uk-gutter); scroll-padding-inline: var(--uk-gutter); }
  & .kh-slides--many .kh-more { display: grid; }
  & .kh-slide { scroll-snap-align: start; }
  & .kh-slides--many + .kh-thumbs { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  & .kh-slides { scroll-behavior: smooth; }
  & .kh-thumbs a { transition: outline-color .15s ease; }
}
`;

type Props = {
  blocks?: ReactElement[]; // core text blocks, under the buy box
  t: Translate; site?: SiteInfo; product?: ProductData | null; addons?: ProductList | null; upsells?: ProductList | null; eyebrow?: string; claim?: string; description?: string; details?: { title?: string; body?: string }[]; show_quantity?: string;
  gallery?: string; height?: string; points?: { icon?: IconName; text?: string }[]; upgrade_heading?: string; upgrade_text?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// The gallery: the selected variant's photo (else the product's first) large and square, which the platform script swaps
// for a chosen variant's own; under it every photo as a thumbnail linking to it (data-site-photo shows it in the large
// one). On a phone the thumbnails give way to a strip that swipes through every photo, snapping, the variant's first. The buy box (#buy, which the sticky buy bar links to): eyebrow, the name (the page's h1 on its own product page and
// on the home page), the rating when one is read, the pitch, ui-kit's add-to-cart form (with up to two of the
// product's cross-sells as add-on checkboxes: refills, accessories), a bundle's items, the merchant's promises as chips,
// the upgrade card (the product's up-sells, with one-click add where there's nothing to choose),
// then folded tabs: the product's description and the merchant's own (how to use, shipping), or the description open.
// Nothing without a product.
// The hero is opaque and stacked above the sticky buy bar (z-index 41 over the bar's 40, under the header's 50), and by
// default at least a screen tall: the bar stays hidden behind it and shows from under its lower edge as it scrolls away.
export default function ProductHero(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>; // no product: the merchant's text blocks alone
  const kind = p.site?.page.kind;
  const own = kind === 'product' && item.url === p.site?.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  // the photos after the main one: a phone swipes through them (styles below); a wider screen shows the thumbnails
  const more = photos.filter((ph) => ph && ph.url !== main?.url);
  const points = (p.points ?? []).filter((pt) => pt && pt.text);
  const rating = item.rating && item.rating.count > 0 && t('product.rating') ? item.rating : null;
  const pitch = p.claim || item.summary;
  // the upgrade card: the product's own up-sells (Swell's), with one-click add where there's nothing to choose
  const sells = Array.isArray(p.upsells?.items) && p.upsells.items.some((x) => x && x.id !== item.id) ? p.upsells : null;
  const right = p.gallery === 'right';
  // the folded tabs: the product's own description (Store text names it), then the merchant's tabs for every product
  const tabbed = (p.description ?? 'tab') === 'tab' && item.description.length > 0 && Boolean(t('landing.description'));
  const details = (p.details ?? []).filter((d) => d && d.title && d.body);
  // quantity prices (Swell's guest tiers, from 2 units): the one-unit price first, then each tier's price per unit; with
  // tiers the quantity box shows, so the shopper can act on them
  const tiers = Array.isArray(item.tiers) && item.price && t('landing.tiers') ? item.tiers : [];
  const qty = (min: number, max: number | null) => (max === min ? String(min) : max === null ? t('landing.tier_from', { min }) : t('landing.tier_range', { min, max }));
  // the store's buying choices (Theme settings): which purchase option the form starts on, and the plans' saving badge
  const settings = p.site?.theme_settings ?? {};
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: p.show_quantity === 'show' || tiers.length ? t('common.quantity') : '', purchase: t('product.purchase_options'),
    one_time: t('product.one_time'), subscribe: t('product.subscribe'), trial: t('product.trial'),
    save: settings.plan_savings === false ? undefined : (percent: number) => t('product.save', { percent }), delivered: (every: string) => t('product.delivered', { every }),
    billed: (every: string) => t('product.billed', { every }), payments: (count: number) => t('product.payments', { count }),
    trial_then: (days: string, price: string) => t('product.trial_then', { days, price }), promise: t('product.promise'),
    addons: t('product.addons'), addon: (name: string, price: string) => t('product.addon', { name, price }),
  };
  // the photos lead in the markup, so a phone shows them first; photos on the right are placed by the grid's direction
  const gallery = (
    <div className="kh-gallery" style={{ display: 'grid', gap: 'var(--uk-space-3)', direction: 'ltr' }}>
      <ul className={more.length ? 'kh-slides kh-slides--many' : 'kh-slides'} aria-label={item.name}>
        <li className="uk-media kh-slide" style={{ aspectRatio: '1 / 1', borderRadius: 'var(--uk-radius-lg)' }}>
          {main ? (
            <Image image={main} sizes="(max-width: 900px) 88vw, 600px" priority variantImage />
          ) : (
            <span style={{ display: 'inline-grid', color: 'var(--uk-color-text-subtle)' }}><Icon name="bag" size={72} /></span>
          )}
        </li>
        {more.map((ph, i) => (
          <li key={i} className="uk-media kh-slide kh-more" style={{ aspectRatio: '1 / 1', borderRadius: 'var(--uk-radius-lg)' }}>
            <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 2 }) || `${item.name} ${i + 2}`} sizes="88vw" />
          </li>
        ))}
      </ul>
      {photos.length > 1 ? (
        <ul className="kh-thumbs">
          {photos.map((ph, i) => (
            <li key={i}>
              <a href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined} className="uk-media" style={{ aspectRatio: '1 / 1', borderRadius: 'var(--uk-radius-sm)' }}>
                <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="96px" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
  const box = (
    <div id="buy" style={{ display: 'grid', gap: 'var(--uk-space-5)', alignContent: 'start', scrollMarginTop: 24, direction: 'ltr' }}>
      <div>
        {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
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
      <div style={{ padding: 'var(--uk-space-5)', borderRadius: 'var(--uk-radius-lg)', background: 'var(--uk-color-muted-bg)' }}>
        <ProductForm product={item} labels={labels} primary={own} locale={p.site?.locale} purchaseDefault={settings.purchase_default === 'standard' ? 'standard' : 'subscription'} addons={p.addons} />
        {p.blocks}
        {tiers.length ? (
          <table className="kh-tiers" style={{ marginTop: 'var(--uk-space-4)' }}>
            <caption style={{ captionSide: 'top', paddingBottom: 'var(--uk-space-2)', textAlign: 'left', fontSize: 'var(--uk-text-sm)', fontWeight: 700, color: 'var(--uk-color-heading)' }}>{t('landing.tiers')}</caption>
            <tbody>
              <tr><th scope="row">{qty(1, tiers[0].min - 1)}</th><td>{item.price ? t('landing.tier_each', { price: item.price.formatted }) : null}</td></tr>
              {tiers.map((tier, i) => (
                <tr key={i}><th scope="row">{qty(tier.min, tier.max)}</th><td>{t('landing.tier_each', { price: tier.price.formatted })}</td></tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </div>
      {item.bundle.length && t('product.bundle') ? (
        <div>
          <h2 style={{ margin: '0 0 var(--uk-space-2)', fontSize: 'var(--uk-text-sm)', fontWeight: 700, color: 'var(--uk-color-heading)' }}>{t('product.bundle')}</h2>
          <ul style={{ display: 'grid', gap: 6, margin: 0, padding: 0, listStyle: 'none', fontSize: 'var(--uk-text-sm)' }}>
            {item.bundle.map((b, i) => (
              <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name="check" size={16} /></span>
                <span>{`${b.quantity} × `}{b.url ? <a href={b.url} style={{ color: 'inherit', textUnderlineOffset: 3 }}>{b.name}</a> : b.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {points.length ? (
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uk-space-2)', margin: 0, padding: 0, listStyle: 'none' }}>
          {points.map((pt, i) => (
            <li key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-accent-soft)', fontSize: 'var(--uk-text-sm)', fontWeight: 600, color: 'var(--uk-color-heading)' }}>
              <span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name={pt.icon ?? 'check'} size={18} /></span>
              {pt.text}
            </li>
          ))}
        </ul>
      ) : null}
      {sells ? (
        <div style={{ display: 'grid', gap: 'var(--uk-space-3)', padding: 'var(--uk-space-4)', border: '1px solid var(--uk-color-line-strong)', borderRadius: 'var(--uk-radius-md)' }}>
          {p.upgrade_heading ? <h2 style={{ margin: 0, fontSize: 'var(--uk-text-xs)', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--uk-color-accent-text, var(--uk-color-accent))' }}>{p.upgrade_heading}</h2> : null}
          {p.upgrade_text ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{p.upgrade_text}</p> : null}
          <SellList list={{ ...sells, items: sells.items.filter((x) => x && x.id !== item.id) }} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') }} sizes="64px" />
        </div>
      ) : null}
      {p.description === 'show' && item.description.length ? (
        <div style={{ fontSize: 'var(--uk-text-md)', color: 'var(--uk-color-text-muted)' }}><RichText value={item.description} /></div>
      ) : null}
      {tabbed || details.length ? (
        <div style={{ borderTop: '1px solid var(--uk-color-line-strong)' }}>
          {tabbed ? (
            <details className="uk-disclosure" style={{ borderColor: 'var(--uk-color-line-strong)' }}>
              <summary>{t('landing.description')}<Icon name="chevron" size={18} /></summary>
              <div style={{ fontSize: 'var(--uk-text-md)' }}><RichText value={item.description} /></div>
            </details>
          ) : null}
          {details.map((d, i) => (
            <details key={i} className="uk-disclosure" style={{ borderColor: 'var(--uk-color-line-strong)' }}>
              <summary>{d.title}<Icon name="chevron" size={18} /></summary>
              <p style={{ whiteSpace: 'pre-line' }}>{d.body}</p>
            </details>
          ))}
        </div>
      ) : null}
    </div>
  );
  return (
    <section style={{ position: 'relative', zIndex: 41, display: 'grid', alignContent: 'center', minHeight: p.height === 'content' ? undefined : '100svh', padding: 'var(--uk-space-7) 0 var(--uk-section-sm)', background: 'var(--uk-color-bg)', ...sectionColours(p) }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 80px)', alignItems: 'start', direction: right ? 'rtl' : 'ltr' }}>
          {gallery}
          {box}
        </div>
      </Container>
    </section>
  );
}
