import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;

    const savedTheme = window.localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const activeTransitionRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleToggleTheme = (event) => {
    const updateTheme = () => setIsDark((value) => !value);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion) {
      updateTheme();
      return;
    }

    if (activeTransitionRef.current) {
      try {
        activeTransitionRef.current.skipTransition();
      } catch {
        // Ignore if transition has already settled.
      }
      activeTransitionRef.current = null;
    }

    const toggleButton = event?.currentTarget;
    const bounds = toggleButton?.getBoundingClientRect();
    const x = bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2;
    const y = bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.style.setProperty('--theme-transition-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-transition-y', `${y}px`);
    document.documentElement.style.setProperty('--theme-transition-radius', `${maxRadius}px`);

    try {
      const transition = document.startViewTransition(updateTheme);
      activeTransitionRef.current = transition;

      transition.ready?.catch(() => {});
      transition.updateCallbackDone?.catch(() => {});
      transition.finished
        .catch(() => {})
        .finally(() => {
          if (activeTransitionRef.current === transition) {
            activeTransitionRef.current = null;
          }
          document.documentElement.style.removeProperty('--theme-transition-x');
          document.documentElement.style.removeProperty('--theme-transition-y');
          document.documentElement.style.removeProperty('--theme-transition-radius');
        });
    } catch {
      updateTheme();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main>
        <Hero />
        <Education />
        <Skills />
        <Experience />
        <Certificates />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
    </MotionConfig>
  );
}
