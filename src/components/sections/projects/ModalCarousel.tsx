import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import clsx from 'clsx';
import { useLanguage } from '../../../hooks/useLanguage';

interface ToolInfo {
  name: string;
  use: string;
}

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  images: string[];
  tools: ToolInfo[];
  description: string;
}

export const ModalCarousel = ({
  open,
  onClose,
  title,
  images,
  tools,
  description,
}: ProjectModalProps) => {
  const [index, setIndex] = useState<number>(0);
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft')
        setIndex((i) => (i - 1 + images.length) % images.length);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, images.length, onClose]);

  if (!images || images.length === 0) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-4xl rounded-2xl bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                {title}
              </h4>
              <button
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={onClose}
                aria-label="Fechar"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
              <div className="relative flex items-center justify-center">
                <img
                  src={images[index]}
                  alt={`${title} ${index + 1}`}
                  className="w-full h-72 object-cover rounded-lg"
                />

                <button
                  aria-label={t('projects.modal.cta.previous')}
                  onClick={() =>
                    setIndex((i) => (i - 1 + images.length) % images.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>

                <button
                  aria-label={t('projects.modal.cta.next')}
                  onClick={() => setIndex((i) => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={clsx(
                        'h-2 w-8 rounded-full transition-all',
                        i === index ? 'bg-blue-500' : 'bg-white/60',
                      )}
                      aria-label={`Ir para imagem ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {description}
                </p>

                <div>
                  <h5 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {t('projects.modal.tools')}
                  </h5>
                  <ul className="mt-3 space-y-3">
                    {tools.map((t) => (
                      <li key={t.name} className="flex items-start gap-3">
                        <div className="mt-1 h-2.5 w-2.5 rounded-full bg-linear-to-r from-blue-400 to-teal-400" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            {t.name}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {t.use}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModalCarousel;
