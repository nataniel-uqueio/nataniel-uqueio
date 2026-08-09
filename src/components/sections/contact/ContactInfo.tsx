import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiLinkedin } from 'react-icons/fi';
import { ContactItem } from './ContactItem';

interface ContactInfo {
  t: (key: string) => string;
}
export const ContactInfo = ({ t }: ContactInfo) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const contactItems = [
    {
      label: t('contact.emailLabel'),
      value: 'natanielau@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&to=natanielau@gmail.com&su=Contact%20via%20Portfolio&body=Hi%20Nataniel%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.',
      icon: FiMail,
    },
    {
      label: t('contact.phoneLabel'),
      value: '+258 86 154 70 71',
      href: 'tel:+258861547071',
      icon: FiPhone,
    },
    {
      label: t('contact.linkedinLabel'),
      value: 'linkedin.com/in/nataniel-uqueio',
      href: 'https://www.linkedin.com/in/nataniel-uqueio',
      icon: FiLinkedin,
    },
  ];
  return (
    <motion.aside
      ref={ref}
      initial={{ opacity: 0, translateX: -24 }}
      animate={inView ? { opacity: 1, translateX: 0 } : {}}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 isolate pointer-events-auto rounded-4xl p-8"
    >
      <div className="mb-6">
        <span className="inline-flex items-center rounded-full border border-blue-500/15 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-300">
          {t('contact.introLabel')}
        </span>
      </div>

      <h3 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {t('contact.introTitle')}
      </h3>

      <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
        {t('contact.introBody')}
      </p>

      <div className="mt-10 space-y-4">
        {contactItems.map((item) => (
          <ContactItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            value={item.value}
            href={item.href}
          />
        ))}
      </div>
    </motion.aside>
  );
};
