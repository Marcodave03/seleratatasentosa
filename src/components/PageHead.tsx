import Breadcrumbs, { type Crumb } from './Breadcrumbs';
import type { Locale } from '@/i18n/config';

export default function PageHead({ eyebrow, title, lead, crumbs, lang = 'id' }: { eyebrow?: string; title: string; lead?: string; crumbs: Crumb[]; lang?: Locale }) {
  return (
    <header className="page-head">
      <div className="container">
        <Breadcrumbs items={crumbs} lang={lang} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-head__lead">{lead}</p>}
      </div>
    </header>
  );
}
