import { useEffect, useRef, useState } from 'react';
import { BackgroundLayers } from './components/landing/BackgroundLayers';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { HeroSection } from './sections/HeroSection';
import { TopicSection } from './sections/TopicSection';
import type { SectionTheme } from './types/section';

function App() {
  const [activeSection, setActiveSection] = useState<SectionTheme>('hero');
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const scrollContainer = mainRef.current;

    if (!scrollContainer) {
      return;
    }

    const sections = scrollContainer.querySelectorAll<HTMLElement>(
      '[data-section-theme]',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const nextSection = visibleEntries[0]?.target.getAttribute(
          'data-section-theme',
        ) as SectionTheme | null;

        if (nextSection) {
          setActiveSection(nextSection);
        }
      },
      {
        root: scrollContainer,
        threshold: [0.35, 0.6, 0.8],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <BackgroundLayers activeSection={activeSection} />

      <main
        ref={mainRef}
        className="relative z-10 h-screen snap-y snap-mandatory overflow-y-auto"
      >
        <HeroSection />
        <HowItWorksSection />
        <TopicSection />
      </main>
    </div>
  );
}

export default App;
