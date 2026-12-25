import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, sectionColours, Text } from 'ui-kit';

export const schema = {
  label: 'Comparison',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'ours_label', type: 'text', label: 'Your column', help: 'Leave empty to use the store\'s name.' },
    { id: 'alt_1_label', type: 'text', label: 'Second column' },
    { id: 'alt_2_label', type: 'text', label: 'Third column', help: 'Leave empty for no third column.' },
    {
      id: 'rows', type: 'list', label: 'Rows', help: 'Write yes or no for a tick or a cross.', max: 10,
      item: [
        { id: 'feature', type: 'text', label: 'What is compared' },
        { id: 'ours', type: 'text', label: 'Yours' },
        { id: 'alt_1', type: 'text', label: 'Second column' },
        { id: 'alt_2', type: 'text', label: 'Third column' },
      ],
      default: [],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'tint'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Row = { feature?: string; ours?: string; alt_1?: string; alt_2?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; intro?: string; ours_label?: string; alt_1_label?: string; alt_2_label?: string;
  rows?: Row[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// A cell's value: "yes" or "no" (any case, also ✓ and ✗) as a drawn tick or cross with its word for screen readers
// (Store text), anything else as written.
function Cell({ value, ours, t }: { value?: string; ours: boolean; t: Translate }) {
  const v = (value ?? '').trim();
  const yes = /^(yes|y|true|✓|✔)$/i.test(v);
  const no = /^(no|n|false|✗|✕|x)$/i.test(v);
  if (yes || no) {
    return (
      <span style={{ display: 'inline-grid', placeItems: 'center', width: 30, height: 30, borderRadius: 'var(--uk-radius-pill)', background: yes ? (ours ? 'var(--uk-color-accent)' : 'var(--uk-color-tile)') : 'transparent', color: yes ? (ours ? 'var(--uk-color-on-accent)' : 'var(--uk-color-heading)') : 'var(--uk-color-text-subtle)', fontSize: 18, fontWeight: 700, lineHeight: 1 }}>
        {yes ? <Icon name="check" size={18} /> : <span aria-hidden="true">{'—'}</span>}
        <span className="uk-visually-hidden">{yes ? t('landing.yes') : t('landing.no')}</span>
      </span>
    );
  }
  return <bdi>{v}</bdi>;
}

// The merchant's own comparison: their product against one or two alternatives, row by row. Every claim is the
// merchant's, and the table says so under it ("Comparison by <store>", Store text). The merchant's column is
// highlighted in the brand color and named after the store unless they name it. A real table (column and row headers),
// sized to fit a phone with three columns; a narrower screen scrolls it sideways rather than squeezing it. Nothing
// until the merchant writes a row.
export default function Comparison({ t, site, eyebrow, heading, intro, ours_label, alt_1_label, alt_2_label, rows = [], tone = 'page', ...colours }: Props) {
  const shown = rows.filter((r) => r && r.feature);
  if (!shown.length) return null;
  const ours = ours_label || site?.store.name || '';
  // the other columns: each when the merchant named it or filled it in
  const alts = ([['alt_1', alt_1_label], ['alt_2', alt_2_label]] as const).filter(([k, l]) => l || shown.some((r) => r[k])).map(([k, l]) => ({ key: k, label: l ?? '' }));
  const third = alts.length > 1;
  const caption = t('landing.comparison_caption', { store: site?.store.name ?? '' });
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0', background: tone === 'tint' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(colours) }}>
      <Container>
        {eyebrow || heading || intro ? (
          <div style={{ maxWidth: 720, margin: '0 auto var(--uk-space-7)', textAlign: 'center' }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? <Heading>{heading}</Heading> : null}
            {intro ? <Text size="lg" tone="muted">{intro}</Text> : null}
          </div>
        ) : null}
        <div style={{ maxWidth: 880, margin: '0 auto', overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: third ? 340 : 300, borderCollapse: 'separate', borderSpacing: 0, fontSize: 'var(--uk-text-md)' }}>
            {caption ? <caption style={{ captionSide: 'bottom', padding: 'var(--uk-space-4) 0 0', fontSize: 'var(--uk-text-xs)', color: 'var(--uk-color-text-muted)', textAlign: 'start' }}>{caption}</caption> : null}
            <thead>
              <tr>
                <td style={{ width: third ? '31%' : '40%' }} />
                <th scope="col" style={{ padding: '16px 10px', fontSize: 'var(--uk-text-sm)', fontWeight: 800, lineHeight: 1.25, textAlign: 'center', color: 'var(--uk-color-on-accent)', background: 'var(--uk-color-accent)', borderRadius: 'var(--uk-radius-md) var(--uk-radius-md) 0 0' }}>{ours}</th>
                {alts.map((a) => <th key={a.key} scope="col" style={{ padding: '16px 10px', fontSize: 'var(--uk-text-sm)', fontWeight: 700, lineHeight: 1.25, textAlign: 'center', color: 'var(--uk-color-text-muted)' }}>{a.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {shown.map((r, i) => (
                <tr key={i}>
                  <th scope="row" style={{ padding: '14px 0', paddingInlineEnd: 12, fontSize: 'var(--uk-text-sm)', lineHeight: 1.35, fontWeight: 600, textAlign: 'start', color: 'var(--uk-color-heading)', borderTop: '1px solid var(--uk-color-line)' }}>{r.feature}</th>
                  <td style={{ padding: '12px 10px', textAlign: 'center', fontWeight: 600, background: 'var(--uk-color-accent-soft)', color: 'var(--uk-color-heading)', borderTop: '1px solid var(--uk-color-line)', borderRadius: i === shown.length - 1 ? '0 0 var(--uk-radius-md) var(--uk-radius-md)' : undefined }}>
                    <Cell value={r.ours} ours t={t} />
                  </td>
                  {alts.map((a) => (
                    <td key={a.key} style={{ padding: '12px 10px', textAlign: 'center', color: 'var(--uk-color-text-muted)', borderTop: '1px solid var(--uk-color-line)' }}>
                      <Cell value={a.key === 'alt_1' ? r.alt_1 : r.alt_2} ours={false} t={t} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
