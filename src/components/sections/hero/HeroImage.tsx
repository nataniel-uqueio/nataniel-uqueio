import { motion } from "framer-motion"
import { BiLocationPlus } from "react-icons/bi"

interface HeroImageProps {
    t: (key: string) => string
}
export const HeroImage = ({t}:HeroImageProps) =>{
    return(
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 20,
              delay: 0.4,
            }}
            className="hidden md:flex  justify-center relative"
          >
            {/* Background Glow */}
            <div
              className="
                absolute
                w-125
                h-125
                rounded-full
                bg-[#7C82FF]/15
                blur-[120px]
                -z-10

              "
            />

            {/* Main Card */}
            <div
              className="
                relative
                w-70 lg:w-90
                h-95  lg:h-110
                rounded-4xl
                overflow-hidden
                bg-[#12121A]/70
                backdrop-blur-xl
            
                shadow-[0_0_80px_rgba(124,130,255,0.7)]
                dark:shadow-[0_0_80px_rgba(124,130,255,0.3)] 

              "
            >
              {/* Neon Border */}
              <div
                className="
                  absolute inset-0
                  rounded-4xl
                  pointer-events-none

                  bg-linear-to-br
                  from-[#7C82FF]
                  via-transparent
                  to-[#A855F7]
                
                  opacity-40
                "
              />

              {/* Photo */}
              <motion.img
                src="/me/pff.webp"
                alt="Nataniel Uqueio"
                width={320}
                height={400}
                loading="lazy"
                decoding="async"
                initial={{ scale: 1 }}
                whileInView={{ scale: 1.02 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="
                  w-full
                  h-full
                  object-cover
                  
                "
              />

              {/* Overlay */}
              <div
                className="
                  absolute inset-0
                  bg-linear-to-t
                  from-[#0A0A0F]
                  via-transparent
                  to-transparent
                "
              />

              {/* Floating Info Card */}
              <div
                className="
                  absolute
                  bottom-3
                  left-5 lg:left-8
                  right-5 lg:right-8
                  rounded-3xl
                  bg-black/40
                  backdrop-blur-md
                
                  border border-white/10
                  px-4 py-2 lg:py-3.5
                "
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="relative flex items-center justify-center">
                    <span
                      className="
                        absolute
                        w-2 h-2
                        rounded-full
                        bg-[#7C82FF]
                        animate-ping
                        opacity-75
                      "
                    />

                    <span
                      className="
                        relative
                        w-2 h-2
                        rounded-full
                        bg-[#7C82FF]
                        shadow-[0_0_12px_rgba(124,130,255,0.8)]
                      "
                    />
                  </div>
                  <span className="text-xs lg:text-sm text-[#A3A3B2] font-light">
                    {t('hero.available')}
                  </span>
                </div>

                <h3
                  className="
                    text-md lg:text-xl
                    font-medium
                    leading-snug
                    text-white
                  "
                >
                  {t('hero.mainRole.first')}{' '}
                  <span
                    className="
                      bg-linear-to-r
                      from-[#7C82FF]
                      to-[#A855F7]
                      bg-clip-text
                      text-transparent
                      pl-1
                    "
                  >
                    {t('hero.mainRole.end')}
                  </span>
                </h3>

                <p className="mt-2 text-[#A3A3B2] text-xs lg:text-sm font-light flex items-center gap-1">
                  <BiLocationPlus /> {t('hero.country')} • {t('hero.province')}
                </p>
              </div>
            </div>
          </motion.div>
    )
}