import type { PropsWithChildren } from 'react';

type TransitionProps = PropsWithChildren<{
  className?: string;
}>;

export function Transition({ children, className = '' }: TransitionProps) {
  return (
    <div
      className={`transition-all duration-300 ease-out motion-reduce:transition-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
