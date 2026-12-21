import React from 'react';
import { motion } from 'framer-motion';
import PortfolioBackground from './PortfolioBackground';
import {
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
} from 'lucide-react';

const experiences = [
  {
    role: 'Frontend Developer Intern',
    organization: 'CSE Tech, Daffodil International University',
    period: 'August 2026 – Present',
    icon: Code2,
    accent: 'text-cyan-600 dark:text-cyan-300',
    dotColor: 'bg-cyan-500 dark:bg-cyan-400',
    points: [
      'Conduct R&D for a project while developing its frontend, building UI components and improving responsive layouts.',
      'Learn and apply new frontend concepts and tools through hands-on work.',
    ],
  },
  {
    role: 'Software Development Intern',
    organization: 'Goinnovior Limited, Mirpur DOHS',
    period: 'July 2026 – November 2026',
    icon: BriefcaseBusiness,
    accent: 'text-blue-600 dark:text-blue-300',
    dotColor: 'bg-blue-500 dark:bg-blue-400',
    points: [
      'Worked on assigned full-stack projects, contributing to both frontend and backend development.',
      'Gained practical experience in full-stack application development and professional software engineering workflows.',
    ],
  },
  {
    role: 'Machine Learning Research Enthusiast',
    organization: 'Research & Data Analysis',
    period: '2025 – Present',
    icon: BrainCircuit,
    accent: 'text-rose-600 dark:text-rose-300',
    dotColor: 'bg-rose-500 dark:bg-rose-400',
    points: [
      'Work on machine learning and data analysis projects.',
      'Apply Logistic Regression for prediction and classification tasks.',
      'Analyze datasets and evaluate model performance.',
    ],
  },
  {
    role: 'Academic Project Developer',
    organization: 'Academic Projects',
    period: '2024 – Present',
    icon: GraduationCap,
    accent: 'text-violet-600 dark:text-violet-300',
    dotColor: 'bg-violet-500 dark:bg-violet-400',
    points: [
      'Develop academic software projects and management systems.',
      'Apply programming and database concepts to solve real-world problems.',
      'Improve software development and problem-solving skills.',
    ],
  },
  {
    role: 'Frontend Developer — Self-Learning',
    organization: 'Self-Learning',
    period: '2023 – Present',
    icon: Code2,
    accent: 'text-emerald-600 dark:text-emerald-300',
    dotColor: 'bg-emerald-500 dark:bg-emerald-400',
    points: [
      'Build responsive websites using React.js and Tailwind CSS.',
      'Create modern and user-friendly web interfaces.',
      'Continuously improve frontend development skills.',
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="page-shell relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950"
    >
      <PortfolioBackground variant="experience" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200">
            <BriefcaseBusiness size={14} />
            Experience
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-950 dark:text-white md:text-5xl">
            Practical Growth Journey
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
            A focused timeline of internships, frontend and full-stack
            development, academic project work, and machine learning research
            practice.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-5xl pl-8 sm:pl-10">
          {/* Properly aligned vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-0.5 bg-gradient-to-b from-cyan-400 via-slate-300 to-emerald-400 dark:from-cyan-400/60 dark:via-white/15 dark:to-emerald-400/60 sm:left-4"
          />

          <div className="grid gap-5 md:gap-6">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="group relative rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:shadow-md hover:shadow-cyan-900/10 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20 sm:p-6"
                >
                  {/* Aligned timeline dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-7 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm ring-4 ring-slate-50 transition-transform duration-300 group-hover:scale-125 dark:border-slate-900 dark:ring-slate-950 sm:-left-[29px] ${item.dotColor}`}
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors duration-300 group-hover:border-cyan-300/70 group-hover:bg-cyan-50 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:group-hover:bg-cyan-400/10">
                      <Icon size={19} strokeWidth={1.8} className={item.accent} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold leading-snug text-slate-950 dark:text-white sm:text-xl">
                            {item.role}
                          </h3>

                          <p className="mt-1.5 flex items-start gap-2 text-sm font-medium leading-relaxed text-cyan-800 dark:text-cyan-200">
                            <BriefcaseBusiness
                              size={14}
                              strokeWidth={1.8}
                              className={`${item.accent} mt-0.5 shrink-0`}
                            />
                            {item.organization}
                          </p>
                        </div>

                        <span className="w-fit shrink-0 rounded-full border border-cyan-700/15 bg-cyan-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-600 dark:border-cyan-300/15 dark:bg-cyan-300/5 dark:text-slate-300">
                          {item.period}
                        </span>
                      </div>

                      <ul className="mt-4 grid gap-2.5 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
