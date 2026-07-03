import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import clsx from 'clsx';
import { Button } from '../../common/Button';
import { ButtonSpinner } from '../../common/ButtonSpinner';

interface ContactFormProps {
  t: (key: string) => string;
  language: 'pt' | 'en';
}
export const ContactForm = ({ t, language }: ContactFormProps) => {

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) return;

    setLoading(true);

    try {
      // Simulação de envio (aqui depois trocas por API / EmailJS / Resend)
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setForm({ name: '', email: '', message: '' });

      alert(language === 'pt' ? 'Mensagem enviada!' : 'Message sent!');
    } catch (err) {
        console.error(err);
      alert(language === 'pt' ? 'Erro ao enviar' : 'Error sending message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-4xl border z-10 border-slate-200/80 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 p-8 shadow-[0_30px_90px_rgba(15,23,42,0.22)] dark:border-slate-800"
    >
      {/* Header */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-slate-100 ">
          {t('contact.formTitle')}
        </h3>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder={language === 'pt' ? 'Seu nome' : 'Your name'}
            className={clsx(
              'w-full rounded-2xl border px-4 py-3 text-[15px]',
              'bg-white/3 text-slate-100 placeholder:text-slate-500',
              'border-white/10 outline-none transition-all',
              'focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10'
            )}
          />
        </div>

        {/* Email */}
        <div>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={clsx(
              'w-full rounded-2xl border px-4 py-3 text-[15px]',
              'bg-white/3 text-slate-100 placeholder:text-slate-500',
              'border-white/10 outline-none transition-all',
              'focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10'
            )}
          />
        </div>

        {/* Message */}
        <div>
          
          <textarea
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder={
              language === 'pt'
                ? 'Conte-me sobre o projecto...'
                : 'Tell me about your project...'
            }
            className={clsx(
              'w-full rounded-2xl border px-4 py-3 text-[15px]',
              'bg-white/3 text-slate-100 placeholder:text-slate-500',
              'border-white/10 outline-none transition-all',
              'focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10'
            )}
          />
        </div>

        {/* Button */}
        <Button
          type="submit"
          disabled={loading}
          className={clsx(
            'w-full gap-2 justify-center',
            loading && 'opacity-70 cursor-not-allowed'
          )}
        >
          {loading
            ? language === 'pt'
            ? 'Enviando...'
            : 'Sending...'
            : t('contact.submit')}

        {loading ? <ButtonSpinner /> : <FiArrowRight className="h-4 w-4" />}
        </Button>
      </form>
    </motion.div>
  );
};