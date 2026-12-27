import PageHead from '@/components/PageHead';
import ContactForm from '@/components/ContactForm';
import { getCompany } from '@/lib/data';
import { pageMetadata, whatsappLink } from '@/lib/site';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = getCompany(lang).contact;
  const t = getDictionary(lang);
  return pageMetadata({ title: t.nav.contact, description: t.contactPage.metaDescription(c.address.full, c.phone), path: '/kontak', lang });
}

export default async function Contact({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const c = getCompany(lang).contact;
  return (
    <>
      <PageHead lang={lang} eyebrow={t.nav.contact} title={t.contactPage.title} lead={c.intro} crumbs={[{ name: t.nav.contact, path: '/kontak' }]} />
      <section className="section container split">
        <div className="contact-info">
          <h2>{t.contactPage.address}</h2>
          <address>{c.address.full}</address>
          <h2>{t.contactPage.operationalAddress}</h2>
          <address>{c.operationalAddress.full}</address>
          <h2>{t.contactPage.phone}</h2>
          <p><a href={`tel:+${c.phoneIntl}`}>{c.phone}</a> · <a href={whatsappLink(t.wa.hello)} target="_blank" rel="noopener noreferrer">{t.cta.whatsapp}</a></p>
          <h2>{t.contactPage.email}</h2>
          <p><a href={`mailto:${c.email}`}>{c.email}</a></p>
        </div>
        <div>
          <h2>{t.contactPage.send}</h2>
          <ContactForm topics={c.topics} email={c.email} lang={lang} />
        </div>
      </section>
    </>
  );
}
