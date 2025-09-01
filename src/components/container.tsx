import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

export default function Container({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('container ', 'mx-auto', 'max-w-7xl', className)}>
      {children}
    </div>
  );
}
