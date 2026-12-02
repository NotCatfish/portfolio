import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';

let hasAnimated = false;

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  useEffect(() => {
    hasAnimated = true;
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden">
      <motion.div 
        key={`kanji-${lang}`}
        initial={hasAnimated ? false : { opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none text-[40vw] font-serif leading-none dark:text-snow-100 text-ink-900"
      >
        知
      </motion.div>

      <div className="max-w-4xl w-full z-10 flex flex-col items-center text-center mt-20">
        <motion.p
          initial={hasAnimated ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-sans text-sm md:text-base tracking-[0.3em] uppercase mb-6 text-ink-700 dark:text-snow-200"
        >
          {t.name}
        </motion.p>
        
        <motion.h1
          initial={hasAnimated ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className={`font-serif text-ink-900 dark:text-snow-100 ${
            lang === 'jp'
              ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]'
              : 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.8rem]'
          } font-normal leading-[1.15] tracking-tight mb-8 max-w-full break-words`}
        >
          {t.tagline1} <span className={`${lang === 'en' ? 'italic' : ''} text-sakura`}>{t.tagline2}</span><span>{t.tagline3}</span>
        </motion.h1>

        <motion.p
          initial={hasAnimated ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="font-sans max-w-lg text-ink-700 dark:text-snow-200 text-lg leading-relaxed mb-12"
        >
          {t.desc}
        </motion.p>

        <div className="flex flex-col gap-8 items-center">
          <motion.a
            href="#work"
            initial={hasAnimated ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="group flex items-center gap-4 font-sans text-sm tracking-widest uppercase text-ink-900 dark:text-snow-100 hover:text-sakura transition-colors duration-300"
          >
            <span className="w-12 h-[1px] bg-ink-900 dark:bg-snow-100 group-hover:bg-sakura group-hover:w-16 transition-all duration-300"></span>
            <span>{t.explore}</span>
            <span className="w-12 h-[1px] bg-ink-900 dark:bg-snow-100 group-hover:bg-sakura group-hover:w-16 transition-all duration-300"></span>
          </motion.a>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/resumes/Indraneel_Samanta_Resume_EN.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={hasAnimated ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="group flex items-center gap-4 font-sans text-sm tracking-widest uppercase text-sakura border border-sakura px-6 py-2 hover:bg-sakura hover:text-snow-100 dark:hover:text-ink-900 transition-colors duration-300"
            >
              <span>{t.downloadResume} (EN)</span>
            </motion.a>

            <motion.a
              href="/resumes/Indraneel_Samanta_Resume_JP.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={hasAnimated ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="group flex items-center gap-4 font-sans text-sm tracking-widest uppercase text-sakura border border-sakura px-6 py-2 hover:bg-sakura hover:text-snow-100 dark:hover:text-ink-900 transition-colors duration-300"
            >
              <span>{t.downloadResume} (JP)</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
