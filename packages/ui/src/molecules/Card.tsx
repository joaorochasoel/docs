import type { ReactNode } from 'react';
import { View } from 'react-native';
import { tv } from 'tailwind-variants';

const cardVariants = tv({
  base: 'w-full rounded-3xl border bg-[#ffffff]',
  variants: {
    variant: {
      default: 'border-[#e4e4e7]',
      muted: 'border-[#e4e4e7] bg-[#fafafa]',
      elevated: 'border-[#e4e4e7] shadow-md',
    },
    padding: {
      md: 'p-4',
      lg: 'p-8',
    },
  },
  defaultVariants: {
    variant: 'default',
    padding: 'lg',
  },
});

export interface CardProps {
  children?: ReactNode;
  variant?: 'default' | 'muted' | 'elevated';
  padding?: 'md' | 'lg';
  className?: string;
}

export function Card({ children, variant = 'default', padding = 'lg', className }: CardProps) {
  return <View className={cardVariants({ variant, padding, className })}>{children}</View>;
}
