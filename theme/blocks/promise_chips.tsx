import type { IconName } from 'ui-kit';
import { Icon } from 'ui-kit';

// The merchant's promises under the buy box (free delivery, returns), each a chip with its icon. Only what the merchant
// writes; nothing without any.
export const schema = {
  label: 'Promises',
  icon: 'list',
  fields: [
    {
      id: 'points', type: 'list', label: 'Promises', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'return', 'shield', 'leaf', 'clock', 'check', 'heart', 'gift', 'droplet', 'sparkle'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
  ],
} as const;

type Props = { points?: { icon?: IconName; text?: string }[] };

export default function PromiseChips({ points }: Props) {
  const list = (points ?? []).filter((pt) => pt && pt.text);
  if (!list.length) return null;
  return (
    <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uk-space-2)', margin: 0, padding: 0, listStyle: 'none' }}>
      {list.map((pt, i) => (
        <li key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 'var(--uk-radius-pill)', background: 'var(--uk-color-accent-soft)', fontSize: 'var(--uk-text-sm)', fontWeight: 600, color: 'var(--uk-color-heading)' }}>
          <span style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name={pt.icon ?? 'check'} size={18} /></span>
          {pt.text}
        </li>
      ))}
    </ul>
  );
}
