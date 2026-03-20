import { SectionHeading } from '../components/ui/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Choose a starting point',
    description:
      'Begin with a role, background, or scenario that shapes the first chapter of your simulation.',
  },
  {
    number: '02',
    title: 'Make meaningful decisions',
    description:
      'Guide players through moments that change relationships, resources, and the direction of their story.',
  },
  {
    number: '03',
    title: 'Watch the world respond',
    description:
      'Turn each choice into visible outcomes that make the game feel reactive and personal.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      data-section-theme="howItWorks"
      className="relative flex min-h-screen snap-start items-center px-6 py-16 md:px-10"
    >
      <div className="mx-auto flex w-full max-w-content flex-col gap-10">
        <SectionHeading
          eyebrow="How It Works"
          title="A clear middle section for your game loop."
          description="Use this area to explain how players move through the simulation in a simple, readable way."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-200">
                {step.number}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
