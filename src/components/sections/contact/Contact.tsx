import { useLanguage } from '../../../hooks/useLanguage';
import { SectionTitle } from '../../common';
import { ContactInfo } from './ContactInfo';
import { ContactForm } from './ContactForm';
import { ContactFooter } from './ContactFooter';

export const Contact = () => {
  const { t, language } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-20 md:px-8 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.13),transparent_30%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.14),transparent_30%)]" />

      <div className="mx-auto max-w-xl lg:max-w-6xl">
        <SectionTitle
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-3 lg:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <ContactInfo t={t} />
          <ContactForm t={t} language={language} />
        </div>

        <div className="mt-10 lg:mt-5 flex justify-center">
          <ContactFooter className="max-w-3xl" />
        </div>
      </div>
    </section>
  );
};
