import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, pricesHiddenFor, ProductInfo, sectionColours } from 'ui-kit';

// The landing page's first screen: the product's photos beside its buy box. Everything about the product comes from the
// store (name, photos, price, options, stock, purchase options, rating). The buy box is a column of blocks the merchant
// orders, hides and adds to (2026-11-25, ui-kit ProductInfo: the price, options, purchase options, add-ons, quantity and
// buy buttons share one product form wherever they sit): by default the name and pitch, then in a tinted box the price,
// options, purchase options, add-ons, the buy buttons (which can be hidden, never removed) and the quantity prices, then
// a bundle's items, the promises, the upgrade card and the folded description. On a product page it shows that page's
// product; on the home page the merchant picks one. The retired fields are what blocks hold now (the name and pitch, the
// quantity box, add-ons, promises, upgrade card, description and tabs); templates that still hold them save and render,
// and they are not shown.
export const schema = {
  label: 'Product hero',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'eyebrow', type: 'text', label: 'Small line above the name', retired: true },
    { id: 'claim', type: 'textarea', label: 'Short pitch under the name', retired: true },
    { id: 'description', type: 'select', label: 'Full description under the buy box', options: ['tab', 'show', 'hide'], retired: true },
    {
      id: 'details', type: 'list', label: 'Tabs on every product', max: 6, retired: true,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
    },
    { id: 'show_quantity', type: 'select', label: 'Quantity box', options: ['hide', 'show'], retired: true },
    { id: 'gallery', type: 'select', label: 'Photos', options: ['left', 'right'], default: 'left' },
    { id: 'height', type: 'select', label: 'Height', help: 'With screen, the sticky bar shows once the hero scrolls away.', options: ['screen', 'content'], default: 'screen' },
    {
      id: 'points', type: 'list', label: 'Promises under the button', max: 4, retired: true,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'return', 'shield', 'leaf', 'clock', 'check', 'heart', 'gift', 'droplet', 'sparkle'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
    },
    { id: 'addons', type: 'product_list', label: 'Add-on checkboxes', max: 2, retired: true },
    { id: 'upsells', type: 'product_list', label: 'Upgrade card', max: 3, retired: true },
    { id: 'upgrade_heading', type: 'text', label: 'Upgrade card: heading', retired: true },
    { id: 'upgrade_text', type: 'text', label: 'Upgrade card: line', retired: true },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
  blocks: {
    types: [
      'hero_heading', 'product_breadcrumbs', 'product_rating', 'product_price', 'variant_picker', 'purchase_plans', 'add_ons', 'quantity_box', 'add_to_cart', 'product_stock',
      'quantity_prices', 'text', 'bundle_contents', 'promise_chips', 'upgrade_card', 'product_description', 'description_fold', 'product_specs', 'collapsible_row', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'hero_heading' }, { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_plans' }, { type: 'add_ons', props: { products: { from: 'cross_sells', limit: 2 } } },
      { type: 'quantity_box', props: { show: 'with quantity prices' } }, { type: 'add_to_cart' }, { type: 'quantity_prices' }, { type: 'bundle_contents' }, { type: 'promise_chips', props: { points: [] } },
      { type: 'upgrade_card', props: { products: { from: 'up_sells', limit: 2 }, heading: 'Upgrade your kit' } }, { type: 'description_fold' },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: 'hero_heading', props: { eyebrow: 'eyebrow', claim: 'claim' } },
      { block: 'add_ons', props: { products: 'addons' } },
      { block: 'quantity_box', when: { show_quantity: 'show' }, set: { show: 'always' } },
      { block: 'promise_chips', props: { points: 'points' } },
      { block: 'upgrade_card', props: { products: 'upsells', heading: 'upgrade_heading', text: 'upgrade_text' } },
      { block: 'description_fold', when: { description: 'show' }, swap: 'product_description' },
      { block: 'description_fold', when: { description: 'hide' }, remove: true },
      { add: 'collapsible_row', items: 'details', props: { title: 'title', text: 'body' }, set: { open: 'closed' }, after: 'description_fold' },
    ],
  },
} as const;

// The gallery's two layouts, the thumbnails' states, the buy box and its folds (section styles: scoped to this section,
// colors by token). Wide: one large photo (the rest are the thumbnails'); up to 900 px: every photo in a strip that
// scrolls sideways and snaps, a little of the next one showing, the thumbnails hidden.
// The tinted buy box: the column from its first buying block (price, options, purchase options, add-ons, quantity, buy
// buttons, stock, quantity prices) to its last is one box, whatever sits between them: each block in it tinted with the
// box's padding at the sides and reaching down into the gap under it, the first with the top padding and corners, the
// last with the bottom's. A block with nothing to show is empty (not displayed) and doesn't count.
export const styles = `
& .no-item{padding:var(--uk-section-sm) 0}
& .no-item:not(:has([data-block]>*)){display:none}
& .no-item [data-block]:empty{display:none}
& .no-item .uk-container>div{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--uk-space-4);max-width:640px}
& .kh-slides { display: grid; margin: 0; padding: 0; list-style: none; }
& .kh-more { display: none; }
@media (min-width: 901px) { & .kh-gallery--end { order: 1; } }
& .kh-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: var(--uk-space-2); margin: 0; padding: 0; list-style: none; }
& .kh-thumbs a { outline: 2px solid transparent; outline-offset: 2px; }
& .kh-thumbs a[aria-current="true"] { outline-color: var(--uk-color-accent); }
& .kh-tiers { width: 100%; border-collapse: collapse; font-size: var(--uk-text-sm); }
& .kh-tiers th, & .kh-tiers td { padding: 6px 0; border-top: 1px solid var(--uk-color-line); text-align: start; }
& .kh-tiers td:last-child { text-align: end; font-weight: 700; color: var(--uk-color-heading); }
& .kh-info > .uk-product-info > :is(:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty),:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty) ~ *):is(:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty),:has(~ :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty))) { padding-inline: var(--uk-space-5); background: var(--uk-color-muted-bg); }
& .kh-info > .uk-product-info > :is(:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty),:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty) ~ *):is(:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty),:has(~ :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty))):has(~ :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty)) { padding-bottom: var(--uk-space-5); margin-bottom: calc(-1 * var(--uk-space-5)); }
& .kh-info > .uk-product-info > :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty):not(:is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty) ~ *) { padding-top: var(--uk-space-5); border-top-left-radius: var(--uk-radius-lg); border-top-right-radius: var(--uk-radius-lg); }
& .kh-info > .uk-product-info > :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty):not(:has(~ :is([data-block-type=product_price],[data-block-type=variant_picker],[data-block-type=purchase_plans],[data-block-type=add_ons],[data-block-type=quantity_box],[data-block-type=add_to_cart],[data-block-type=product_stock],[data-block-type=quantity_prices]):not(:empty))) { padding-bottom: var(--uk-space-5); border-bottom-left-radius: var(--uk-radius-lg); border-bottom-right-radius: var(--uk-radius-lg); }
& .kh-folds, & .kh-info .uk-product-rows { border-top: 1px solid var(--uk-color-line-strong); }
& .kh-folds .uk-disclosure, & .kh-info .uk-product-rows .uk-disclosure { border-color: var(--uk-color-line-strong); }
& .kh-info [data-block-type="description_fold"]:not(:empty) + .uk-product-rows { margin-top: calc(-1 * var(--uk-space-5)); border-top: 0; }
& [data-block-type="hero_heading"] .uk-stars { gap: 2px; color: var(--uk-color-highlight); }
& [data-block-type="hero_heading"] .uk-stars > svg { stroke: none; }
& [data-block-type="hero_heading"] .uk-stars > svg[fill="none"] { display: none; }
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
  blocks?: ReactElement[]; // the buy box's blocks
  t: Translate; site?: SiteInfo; product?: ProductData | null; gallery?: string; height?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// The gallery: the selected variant's photo (else the product's first) large and square, which the platform script swaps
// for a chosen variant's own; under it every photo as a thumbnail linking to it (data-site-photo shows it in the large
// one). On a phone the thumbnails give way to a strip that swipes through every photo, snapping, the variant's first.
// The buy box (#buy, which the sticky buy bar links to): the column of blocks (ProductInfo). Only the page's own product
// has the primary form (the one whose choice goes into the address). Nothing but the blocks without a product.
// The hero is opaque and stacked above the sticky buy bar (z-index 41 over the bar's 40, under the header's 50), and by
// default at least a screen tall: the bar stays hidden behind it and shows from under its lower edge as it scrolls away.
export default function ProductHero(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  // no product (none chosen, or a deleted one): the blocks that need none, within the page's width
  if (!item) return p.blocks ? <section className="no-item"><Container><div>{p.blocks}</div></Container></section> : null;
  const kind = p.site?.page.kind;
  const own = kind === 'product' && item.url === p.site?.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  // the photos after the main one: a phone swipes through them (styles below); a wider screen shows the thumbnails
  const more = photos.filter((ph) => ph && ph.url !== main?.url);
  const right = p.gallery === 'right';
  // the store's buying choice (Theme settings): which purchase option the form starts on
  const settings = p.site?.theme_settings ?? {};
  // the photos lead in the markup, so a phone shows them first; photos on the right are placed by order on wide screens
  const gallery = (
    <div className={right ? 'kh-gallery kh-gallery--end' : 'kh-gallery'} style={{ display: 'grid', gap: 'var(--uk-space-3)' }}>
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
    <div id="buy" className="kh-info" style={{ scrollMarginTop: 24 }}>
      <ProductInfo
        product={item} primary={own} locale={p.site?.locale} blocks={p.blocks} purchaseDefault={settings.purchase_default === 'standard' ? 'standard' : 'subscription'}
        pricesHidden={pricesHiddenFor(p.site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: p.site?.theme_settings?.apply_page })}
      />
    </div>
  );
  return (
    <section style={{ position: 'relative', zIndex: 41, display: 'grid', alignContent: 'center', minHeight: p.height === 'content' ? undefined : '100svh', padding: 'var(--uk-space-7) 0 var(--uk-section-sm)', background: 'var(--uk-color-bg)', ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: right ? 'minmax(0, 1fr) minmax(0, 1.1fr)' : 'minmax(0, 1.1fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 80px)', alignItems: 'start' }}>
          {gallery}
          {box}
        </div>
      </Container>
    </section>
  );
}
