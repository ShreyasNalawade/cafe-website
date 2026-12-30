import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer';
  size?: 'default' | 'wide' | 'narrow';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-5xl',
  default: 'max-w-[1380px]',
  wide: 'max-w-[1600px]',
};

export function Container({
  children,
  className = '',
  as: Component = 'div',
  size = 'default',
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full px-6 sm:px-10 lg:px-14 xl:px-20 ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
