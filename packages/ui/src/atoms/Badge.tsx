import type { ReactNode } from 'react';
import { View } from 'react-native';
import { tv } from 'tailwind-variants';

import { Text } from './Text';

const badgeVariants = tv({
  slots: {
    container: 'self-start rounded-full px-2.5 py-1',
    text: 'text-xs font-medium',
  },
  variants: {
    variant: {
      default: {
        container: 'bg-[#fafafa] border border-[#e4e4e7]',
        text: 'text-[#71717a]',
      },
      success: {
        container: 'bg-green-50 border border-green-200',
        text: 'text-green-700',
      },
      warning: {
        container: 'bg-amber-50 border border-amber-200',
        text: 'text-amber-700',
      },
      danger: {
        container: 'bg-red-50 border border-red-200',
        text: 'text-red-700',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface BadgeProps {
  children?: ReactNode;
  label?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export function Badge({ children, label, variant = 'default' }: BadgeProps) {
  const { container, text } = badgeVariants({ variant });
  const content = children ?? label;

  return (
    <View className={container()}>
      {typeof content === 'string' ? <Text className={text()}>{content}</Text> : content}
    </View>
  );
}
