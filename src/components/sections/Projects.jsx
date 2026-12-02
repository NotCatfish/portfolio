import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';

let hasAnimated = false;

const projectImages = [
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop', // Academic & AI Knowledge for StudyML
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop', // Data Science/Dashboard for Spotify ML
  'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=2070&auto=format&fit=crop', // Japan/Anime aesthetic for Otakufy
];

export default function Projects() {
  const { lang } = useLanguage();
  const t = translations[lang].projects;

  useEffect(() => {
    hasAnimated = true;
  }, []);

  return (
    <section id="work" className="scroll-mt-16 md:scroll-mt-20 py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div>
      <motion.div
        initial={hasAnimated ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16"
      >
        <h2 
          className={`font-serif text-ink-900 dark:text-snow-100 ${lang === 'jp' ? 'text-5xl md:text-6xl' : 'text-4xl md:text-5xl'} mb-4`}
          dangerouslySetInnerHTML={{ __html: t.title }}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {t.items.map((project, index) => {
          const primaryUrl = project.live || project.github;
          return (
            <motion.div
              key={index}
              initial={hasAnimated ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              className="group flex flex-col justify-between"
            >
              <div>
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative overflow-hidden mb-6 aspect-[4/3] bg-ink-900/5 dark:bg-snow-100/5 cursor-pointer"
                >
                  <motion.img 
                    src={projectImages[index]} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-ink-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center backdrop-blur-sm">
                    <p className="text-snow-100 font-sans text-sm tracking-wide leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {project.description}
                    </p>
                  </div>
                </a>
                
                <div>
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group/title cursor-pointer"
                  >
                    <h3 className={`font-serif text-ink-900 dark:text-snow-100 ${lang === 'jp' ? 'text-3xl' : 'text-2xl'} mb-2 group-hover/title:text-sakura transition-colors duration-300`}>
                      {project.title}
                    </h3>
                  </a>
                  <p className="font-sans text-xs tracking-widest uppercase text-ink-700 dark:text-snow-200 mb-2">
                    {project.category}
                  </p>
                  <p className="font-sans text-xs text-ink-900/60 dark:text-snow-100/60">
                    {project.tech}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-ink-900/10 dark:border-snow-100/10 font-sans text-xs tracking-widest uppercase">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sakura border border-sakura hover:bg-sakura hover:text-snow-100 dark:hover:text-ink-900 transition-colors duration-300"
                  >
                    <span>{t.live}</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-ink-900/30 dark:border-snow-100/30 text-ink-900 dark:text-snow-100 hover:border-ink-900 dark:hover:border-snow-100 hover:bg-ink-900 hover:text-snow-100 dark:hover:bg-snow-100 dark:hover:text-ink-900 transition-colors duration-300"
                  >
                    <span>{t.github}</span>
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
