import type { IconName } from 'ui-kit';
import { Button, Container, Heading, Icon, sectionColours } from 'ui-kit';

export const schema = {
  label: 'Guarantee band',
  fields: [
    { id: 'badge', type: 'text', label: 'Badge figure, e.g. 30 or 100%' },
    { id: 'badge_label', type: 'text', label: 'Badge word, e.g. days' },
    { id: 'icon', type: 'select', label: 'Icon', help: 'Shown when there is no badge figure.', options: ['shield', 'return', 'heart', 'check', 'leaf', 'truck', 'clock'], default: 'shield' },
    { id: 'heading', type: 'text', label: 'Promise' },
    { id: 'text', type: 'textarea', label: 'Details' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link, e.g. your refund policy' },
    { id: 'tone', type: 'select', label: 'Background', options: ['brand', 'tint', 'page'], default: 'brand' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

type Props = {
  badge?: string; badge_label?: string; icon?: IconName; heading?: string; text?: string; link_label?: string; link_href?: string; tone?: string;
  background_colour?: string; text_colour?: string;
};

// One promise the merchant makes (a trial, a guarantee, free returns) in a full-width field of the brand color: a round
// badge with their figure and word (or an icon), the promise, its details and a link to the terms the merchant names (a
// policy page exists only when the store has that policy's text). It is the merchant's promise in their words; nothing
// shows until they write it.
export default function GuaranteeBand({ badge, badge_label, icon = 'shield', heading, text, link_label, link_href, tone = 'brand', ...colours }: Props) {
  if (!heading && !text) return null;
  const brand = tone === 'brand';
  return (
    <section
      className={brand ? 'uk-tone--accent' : undefined}
      style={{ padding: 'var(--uk-section-md) 0', background: brand ? undefined : tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours, brand ? 'accent' : 'page') }}
    >
      <Container>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--uk-space-6) var(--uk-space-8)', maxWidth: 980, margin: '0 auto' }}>
          <div aria-hidden={badge ? undefined : 'true'} style={{ display: 'grid', placeItems: 'center', alignContent: 'center', flex: 'none', width: 156, height: 156, padding: 14, borderRadius: 'var(--uk-radius-pill)', border: brand ? '2px dashed var(--uk-color-on-accent-muted)' : '2px dashed var(--uk-color-accent)', color: brand ? 'var(--uk-color-on-accent)' : 'var(--uk-color-accent)', textAlign: 'center' }}>
            {badge ? (
              <>
                <span style={{ fontFamily: 'var(--uk-font-heading)', fontSize: badge.length > 14 ? 14 : badge.length > 7 ? 20 : badge.length > 4 ? 32 : 48, maxWidth: '100%', maxHeight: badge.length > 14 ? '4.8em' : undefined, overflow: badge.length > 14 ? 'hidden' : undefined, overflowWrap: 'anywhere', fontWeight: 800, lineHeight: badge.length > 14 ? 1.2 : 1, letterSpacing: '-0.03em' }}>{badge}</span>
                {badge_label ? <span style={{ maxWidth: '100%', maxHeight: '4.8em', overflow: 'hidden', overflowWrap: 'anywhere', marginTop: 4, fontSize: 'var(--uk-text-xs)', fontWeight: 700, letterSpacing: badge_label.length > 14 ? '.06em' : '.12em', textTransform: 'uppercase' }}>{badge_label}</span> : null}
              </>
            ) : <Icon name={icon} size={56} />}
          </div>
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            {heading ? <Heading size="md">{heading}</Heading> : null}
            {text ? <p style={{ maxWidth: 560, margin: 0, fontSize: 'var(--uk-text-lg)', color: brand ? 'var(--uk-color-on-accent-muted)' : 'var(--uk-color-text-muted)' }}>{text}</p> : null}
            {link_label ? (
              <div style={{ marginTop: 'var(--uk-space-5)' }}>
                <Button href={link_href} variant={brand ? 'inverse' : 'secondary'}>{link_label}</Button>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

