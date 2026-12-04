import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Summary } from './sections/Summary';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import { primeClickSound } from './utils/sounds';
import { initBrowserCompat } from './utils/browserCompat';

function App() {
  useEffect(() => {
    // Initialize browser compatibility polyfills
    initBrowserCompat();
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      primeClickSound();
    };

    window.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <ScrollToTop />
      <div className="min-h-screen page-enter">
        <main>
          <Hero />
          <About />
          <div className="section-rule" aria-hidden />
          <Summary />
          <Projects />
          <div className="section-rule" aria-hidden />
          <Skills />
          <Experience />
          <div className="section-rule" aria-hidden />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
