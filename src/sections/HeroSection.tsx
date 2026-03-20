import { HeroContent } from '../components/landing/HeroContent';

export function HeroSection() {
  return (
    <section
      data-section-theme="hero"
      className="relative flex min-h-screen snap-start items-center overflow-hidden px-6 py-16 md:px-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.1),_transparent_35%),radial-gradient(circle_at_bottom,_rgba(99,102,241,0.1),_transparent_42%)]" />

      <div className="relative mx-auto flex w-full max-w-content items-center justify-center">
        <HeroContent />
      </div>
    </section>
  );
}
