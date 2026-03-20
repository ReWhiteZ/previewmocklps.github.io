import { Transition } from '../ui/Transition';

export function HeroContent() {
  return (
    <Transition className="flex w-full max-w-4xl flex-col items-center gap-6 text-center">
      {/*  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-[0.2em] text-sky-200">
        Life Simulation Game
      </span> */}

      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
        Life Simulation Game
      </h1>

      <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
        A decision-based simulation platform
        to explore your thinking and behavior
      </p>

      <a
        href="#paths"
        className="inline-flex items-center justify-center rounded-2xl bg-button-gradient px-10 py-4 text-base font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      >
        Start Simulation
      </a>
    </Transition>
  );
}
