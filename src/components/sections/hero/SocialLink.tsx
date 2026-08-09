import clsx from "clsx";
import { motion } from "framer-motion";


interface SocialLinkProps {
  href: string;
  arialLabel: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon:any ;
}

export const SocialLink = ({ href, arialLabel, icon }: SocialLinkProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={arialLabel}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={clsx(
        'text-slate-600 dark:text-slate-400',
        'hover:text-[#2563eb] dark:hover:text-accent',
        'transition-colors duration-200',
        'font-medium text-sm',
      )}
    >
      {icon}
    </motion.a>
  );
};