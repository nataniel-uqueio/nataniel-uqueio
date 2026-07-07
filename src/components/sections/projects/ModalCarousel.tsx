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
  const [index, setIndex] = useState(0);
  const { t } = useLanguage();

  const hasImages = images?.length > 0;

  // ESC + arrow navigation
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!hasImages) return;

      if (e.key === 'ArrowRight') {
        setIndex((i) => (i + 1) % images.length);
      }

      if (e.key === 'ArrowLeft') {
        setIndex((i) => (i - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, images.length, onClose, hasImages]);

  // scroll lock (UX importante)
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!hasImages) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50  flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ y: 20, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.98, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            role="dialog"
            aria-modal="true"
            className="
              relative z-10 w-full max-w-xl lg:max-w-5xl
              overflow-hidden rounded-[28px]
              border border-slate-200/70
              bg-white/90 backdrop-blur-xl
              shadow-[0_30px_120px_rgba(0,0,0,0.35)]
              dark:border-slate-800
              dark:bg-slate-900/90
            "
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-slate-200/60 px-5 py-4 dark:border-slate-800">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h4>

              <button
                onClick={onClose}
                className="
                  rounded-xl p-2
                  text-slate-600
                  hover:bg-slate-100
                  dark:text-slate-300 dark:hover:bg-slate-800
                  transition
                "
                aria-label={t('projects.modal.close')}
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* BODY */}
            <div className="grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr]">
              {/* IMAGE */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <motion.img
                    key={index}
                    src={images[index]}
                    alt={`${title} ${index + 1}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className=" h-[350px] lg:h-[400px] w-full object-cover"
                  />
                </div>

                {/* NAV BUTTONS */}
                <button
                  onClick={() =>
                    setIndex((i) => (i - 1 + images.length) % images.length)
                  }
                  className="
                    absolute left-3 top-1/2 -translate-y-1/2
                    rounded-full backdrop-blur-3xl p-2
                    shadow-lg hover:cursor-pointer
                    transition
                  "
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>

                <button
                  onClick={() => setIndex((i) => (i + 1) % images.length)}
                  aria-label={t('projects.modal.cta.next')}
                  className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    rounded-full backdrop-blur-3xl p-2
                    shadow-lg hover:cursor-pointer
                    transition
                  "
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>

                {/* DOTS */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={clsx(
                        'h-2 rounded-full transition-all',
                        i === index
                          ? 'w-8 bg-blue-500'
                          : 'w-2 bg-white/60 dark:bg-slate-600',
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* CONTENT */}
              <div className="space-y-6">
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {description}
                </p>

                {/* TOOLS */}
                <div>
                  <h5 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {t('projects.modal.tools')}
                  </h5>

                  <ul className="mt-4 space-y-4">
                    {tools.map((tool) => (
                      <li key={tool.name} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-teal-400" />

                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {tool.name}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {tool.use}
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

// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
// import clsx from 'clsx';
// import { useLanguage } from '../../../hooks/useLanguage';

// interface ToolInfo {
//   name: string;
//   use: string;
// }

// interface ProjectModalProps {
//   open: boolean;
//   onClose: () => void;
//   title: string;
//   images: string[];
//   tools: ToolInfo[];
//   description: string;
// }

// export const ModalCarousel = ({
//   open,
//   onClose,
//   title,
//   images,
//   tools,
//   description,
// }: ProjectModalProps) => {
//   const [index, setIndex] = useState<number>(0);
//   const { t } = useLanguage();

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onClose();
//       if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
//       if (e.key === 'ArrowLeft')
//         setIndex((i) => (i - 1 + images.length) % images.length);
//     };
//     if (open) window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [open, images.length, onClose]);

//   if (!images || images.length === 0) return null;

//   return (
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         >
//           <div className="absolute inset-0 bg-black/60" onClick={onClose} />

//           <motion.div
//             initial={{ y: 24, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: 24, opacity: 0 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 24 }}
//             role="dialog"
//             aria-modal="true"
//             className="relative z-10 w-full max-w-4xl rounded-2xl bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
//           >
//             <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
//               <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
//                 {title}
//               </h4>
//               <button
//                 className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
//                 onClick={onClose}
//                 aria-label="Fechar"
//               >
//                 <FiX className="h-5 w-5" />
//               </button>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
//               <div className="relative flex items-center justify-center">
//                 <img
//                   src={images[index]}
//                   alt={`${title} ${index + 1}`}
//                   className="w-full h-72 object-cover rounded-lg"
//                 />

//                 <button
//                   aria-label={t('projects.modal.cta.previous')}
//                   onClick={() =>
//                     setIndex((i) => (i - 1 + images.length) % images.length)
//                   }
//                   className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
//                 >
//                   <FiChevronLeft className="h-5 w-5" />
//                 </button>

//                 <button
//                   aria-label={t('projects.modal.cta.next')}
//                   onClick={() => setIndex((i) => (i + 1) % images.length)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md hover:bg-white"
//                 >
//                   <FiChevronRight className="h-5 w-5" />
//                 </button>

//                 <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
//                   {images.map((_, i) => (
//                     <button
//                       key={i}
//                       onClick={() => setIndex(i)}
//                       className={clsx(
//                         'h-2 w-8 rounded-full transition-all',
//                         i === index ? 'bg-blue-500' : 'bg-white/60',
//                       )}
//                       aria-label={`Ir para imagem ${i + 1}`}
//                     />
//                   ))}
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <p className="text-sm text-slate-600 dark:text-slate-400">
//                   {description}
//                 </p>

//                 <div>
//                   <h5 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
//                     {t('projects.modal.tools')}
//                   </h5>
//                   <ul className="mt-3 space-y-3">
//                     {tools.map((t) => (
//                       <li key={t.name} className="flex items-start gap-3">
//                         <div className="mt-1 h-2.5 w-2.5 rounded-full bg-linear-to-r from-blue-400 to-teal-400" />
//                         <div>
//                           <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
//                             {t.name}
//                           </p>
//                           <p className="text-sm text-slate-600 dark:text-slate-400">
//                             {t.use}
//                           </p>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default ModalCarousel;
