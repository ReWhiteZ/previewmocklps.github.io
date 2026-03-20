import { Transition } from '../ui/Transition';
import type { PathItem } from '../../types/content';

type PathCardProps = {
  item: PathItem;
};

export function PathCard({ item }: PathCardProps) {
  return (
    <Transition className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm hover:border-sky-300/40 hover:bg-white/10">
      <article className="flex h-full flex-col gap-4">
        <span className="text-sm font-medium uppercase tracking-[0.18em] text-sky-200">
          {item.tag}
        </span>
        <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
        <p className="text-base leading-7 text-slate-300">
          {item.description}
        </p>
      </article>
    </Transition>
  );
}
