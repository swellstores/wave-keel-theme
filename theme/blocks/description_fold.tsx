import type { SectionContext, Translate } from 'ui-kit';
import { Icon, RichText, sectionProduct } from 'ui-kit';

// The product's own description folded in a tab (its name is Store text), closed at first. Nothing without a
// description.
export const schema = { label: 'Description (folded)', icon: 'text', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function DescriptionFold({ t, section }: Props) {
  const item = sectionProduct(section);
  if (!item?.description.length || !t('landing.description')) return null;
  return (
    <div className="kh-folds">
      <details className="uk-disclosure">
        <summary>{t('landing.description')}<Icon name="chevron" size={18} /></summary>
        <div style={{ fontSize: 'var(--uk-text-md)' }}><RichText value={item.description} /></div>
      </details>
    </div>
  );
}
