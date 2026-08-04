import { motion } from 'framer-motion';
import { HiOutlineCheckCircle } from 'react-icons/hi2';

interface ExperienceAchievementsProps {
  achievements: string[];
  index: number;
  inView: boolean;
}

export const ExperienceAchievements = ({
  achievements,
  index,
  inView,
}: ExperienceAchievementsProps) => {
  return (
    <ul className="flex flex-col gap-2 mb-5">
      {achievements.map((achievement, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, translateX: -10 }}
          animate={
            inView
              ? { opacity: 1, translateX: 0 }
              : { opacity: 0, translateX: -10 }
          }
          transition={{ delay: index * 0.15 + i * 0.05 + 0.3 }}
          className="flex items-start gap-2"
        >
          <HiOutlineCheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
          <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {achievement}
          </span>
        </motion.li>
      ))}
    </ul>
  );
};
