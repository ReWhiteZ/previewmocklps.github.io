import type { SectionTheme } from '../../types/section';

type BackgroundLayersProps = {
  activeSection: SectionTheme;
};

const backgroundThemes: Record<SectionTheme, string> = {
  hero:
    'bg-[linear-gradient(180deg,_#2a0a4a_0%,_#221047_48%,_#1a0f3a_100%)]',
  howItWorks:
    'bg-[linear-gradient(180deg,_#111827_0%,_#0e1a33_45%,_#0a1f3c_100%)]',
  topic:
    'bg-[linear-gradient(180deg,_#0a1f3c_0%,_#11193f_45%,_#1b1445_100%)]',
};

const glowThemes: Record<SectionTheme, string> = {
  hero:
    'bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.22),_transparent_36%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.12),_transparent_42%)]',
  howItWorks:
    'bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.14),_transparent_35%),radial-gradient(circle_at_bottom,_rgba(34,197,94,0.08),_transparent_40%)]',
  topic:
    'bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_34%),radial-gradient(circle_at_bottom,_rgba(139,92,246,0.14),_transparent_42%)]',
};

export function BackgroundLayers({ activeSection }: BackgroundLayersProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {(Object.keys(backgroundThemes) as SectionTheme[]).map((section) => {
        const isActive = section === activeSection;

        return (
          <div
            key={section}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`absolute inset-0 ${backgroundThemes[section]}`} />
            <div className={`absolute inset-0 ${glowThemes[section]}`} />
          </div>
        );
      })}
    </div>
  );
}
