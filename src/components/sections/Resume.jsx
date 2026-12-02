import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';

let hasAnimated = false;

// Standard scroll-triggered slide-up animation (matching About.jsx)
const ProgressiveBlock = ({ children, className, as = "div" }) => {
  const Component = motion[as] || motion.div;
  
  useEffect(() => {
    hasAnimated = true;
  }, []);

  return (
    <Component 
      className={className}
      initial={hasAnimated ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </Component>
  );
};

export default function Resume() {
  const { lang } = useLanguage();
  const t = translations[lang].resume;

  return (
    <div className="resume-root pt-32 pb-20 px-6 md:px-12 mx-auto max-w-[900px] font-sans text-black/[0.67] dark:text-white/[0.67] [&_strong]:text-black/[0.85] dark:[&_strong]:text-white/[0.85] [&_strong]:font-semibold leading-relaxed">
      
      {/* 1. Name & Contact */}
      <ProgressiveBlock>
        <h1 className="text-[2.2rem] md:text-[3rem] font-bold tracking-tight mb-2 uppercase text-black dark:text-white">
          {t.name}
        </h1>
        <div className="flex flex-wrap items-center gap-x-2 text-[0.95rem] text-amber-700 dark:text-cyan-100 font-medium">
          {t.contact.map((item, index) => (
            <React.Fragment key={index}>
              <a href={item.href} className="hover:underline hover:opacity-80 transition-opacity">
                {item.label}
              </a>
              {index < t.contact.length - 1 && <span className="opacity-40"> | </span>}
            </React.Fragment>
          ))}
        </div>
      </ProgressiveBlock>

      {/* 2. Education */}
      <ProgressiveBlock>
        <h2 className="text-[1.4rem] border-b-2 border-black/20 dark:border-white/20 pb-2 mt-10 uppercase tracking-[0.08em] font-semibold text-black dark:text-white">
          {t.education.title}
        </h2>
      </ProgressiveBlock>
      
      {t.education.items.map((item, index) => (
        <ProgressiveBlock key={index} className="mt-5">
          <div className="mb-6">
            <h3 className="text-[1.15rem] mb-1.5 flex flex-col md:flex-row md:justify-between md:items-center text-amber-700 dark:text-cyan-100">
              <span>{item.school}</span>
              <span className="text-[0.85rem] font-medium text-amber-700 dark:text-cyan-100 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded-full mt-2 md:mt-0 whitespace-nowrap self-start md:self-auto">{item.date}</span>
            </h3>
            <p className="m-0 text-[1rem]">{item.degree}</p>
          </div>
        </ProgressiveBlock>
      ))}

      {/* 3. Technical Skills */}
      <ProgressiveBlock>
        <h2 className="text-[1.4rem] border-b-2 border-black/20 dark:border-white/20 pb-2 mt-10 uppercase tracking-[0.08em] font-semibold text-black dark:text-white">
          {t.skills.title}
        </h2>
      </ProgressiveBlock>
      
      <ProgressiveBlock className="mt-5">
        <ul className="list-none p-0 m-0 space-y-3">
          {t.skills.items.map((skill, index) => (
            <li key={index} className="text-[1rem]">
              <span className="text-amber-700 dark:text-cyan-100 font-semibold">{skill.category}:</span> {skill.text}
            </li>
          ))}
        </ul>
      </ProgressiveBlock>

      {/* 4. Technical Projects */}
      <ProgressiveBlock>
        <h2 className="text-[1.4rem] border-b-2 border-black/20 dark:border-white/20 pb-2 mt-10 uppercase tracking-[0.08em] font-semibold text-black dark:text-white">
          {t.projects.title}
        </h2>
      </ProgressiveBlock>
      
      <div className="mt-5 space-y-8">
        {t.projects.items.map((project, index) => (
          <ProgressiveBlock key={index}>
            <div>
              <h3 className="text-[1.15rem] mb-1 flex flex-col md:flex-row md:justify-between md:items-center text-amber-700 dark:text-cyan-100">
                {project.link ? (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-bold text-amber-700 dark:text-cyan-100 inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white hover:underline transition-all group cursor-pointer"
                  >
                    <span>{project.name}</span>
                    <span className="text-[0.85em] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">↗</span>
                  </a>
                ) : (
                  <span className="font-bold">{project.name}</span>
                )}
                <span className="text-[0.85rem] font-medium text-amber-700 dark:text-cyan-100 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded-full mt-2 md:mt-0 whitespace-nowrap self-start md:self-auto">{project.role}</span>
              </h3>
              <div className="font-medium text-[0.95rem] text-amber-700 dark:text-cyan-100 mt-2 mb-4">{project.tech}</div>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              {project.points.map((point, i) => (
                <li key={i} className="text-[1rem] pl-1">
                  <span dangerouslySetInnerHTML={{ __html: point }} />
                </li>
              ))}
            </ul>
          </ProgressiveBlock>
        ))}
      </div>

      {/* 5. Experience */}
      <ProgressiveBlock>
        <h2 className="text-[1.4rem] border-b-2 border-black/20 dark:border-white/20 pb-2 mt-10 uppercase tracking-[0.08em] font-semibold text-black dark:text-white">
          {t.experience.title}
        </h2>
      </ProgressiveBlock>
      
      <div className="mt-5 space-y-8">
        {t.experience.items.map((exp, index) => (
          <ProgressiveBlock key={index}>
            <div>
              <h3 className="text-[1.15rem] mb-1 flex flex-col md:flex-row md:justify-between md:items-center text-amber-700 dark:text-cyan-100">
                <span className="font-bold">{exp.role}</span>
                <span className="text-[0.85rem] font-medium text-amber-700 dark:text-cyan-100 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded-full mt-2 md:mt-0 whitespace-nowrap self-start md:self-auto">{exp.date}</span>
              </h3>
              <p className="m-0 italic text-[1rem] mb-1 text-amber-700 dark:text-cyan-100">{exp.company}</p>
              {exp.tech && <div className="font-medium text-[0.95rem] text-amber-700 dark:text-cyan-100 mt-1 mb-3">{exp.tech}</div>}
            </div>
            <ul className="list-disc pl-6 space-y-2">
              {exp.points.map((point, i) => (
                <li key={i} className="text-[1rem] pl-1">
                  <span dangerouslySetInnerHTML={{ __html: point }} />
                </li>
              ))}
            </ul>
          </ProgressiveBlock>
        ))}
      </div>

      {/* 6. Certifications */}
      {t.certifications && (
        <>
          <ProgressiveBlock>
            <h2 className="text-[1.4rem] border-b-2 border-black/20 dark:border-white/20 pb-2 mt-10 uppercase tracking-[0.08em] font-semibold text-black dark:text-white">
              {t.certifications.title}
            </h2>
          </ProgressiveBlock>
          
          {t.certifications.items.map((cert, index) => (
            <ProgressiveBlock key={index} className="mt-5">
              <div className="mb-8">
                <h3 className="text-[1.15rem] mb-1 flex flex-col md:flex-row md:justify-between md:items-center text-amber-700 dark:text-cyan-100">
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-amber-700 dark:text-cyan-100 inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white hover:underline transition-all group cursor-pointer"
                    >
                      <span>{cert.name}</span>
                      <span className="text-[0.85em] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">↗</span>
                    </a>
                  ) : (
                    <span>{cert.name}</span>
                  )}
                  <span className="text-[0.85rem] font-medium text-amber-700 dark:text-cyan-100 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded-full mt-2 md:mt-0 whitespace-nowrap self-start md:self-auto">{cert.date}</span>
                </h3>
                <p className="m-0 text-[1rem] text-black/[0.85] dark:text-white/[0.85]">{cert.issuer}</p>
              </div>
            </ProgressiveBlock>
          ))}
        </>
      )}

    </div>
  );
}
