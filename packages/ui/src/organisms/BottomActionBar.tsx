import type { ReactNode } from 'react';
import { View } from 'react-native';

export interface BottomActionBarProps {
  children?: ReactNode;
  elevated?: boolean;
  className?: string;
}

export function BottomActionBar({ children, elevated = true, className }: BottomActionBarProps) {
  return (
    <View
      className={[
        'w-full border-t border-[#e4e4e7] bg-white p-4',
        elevated ? 'shadow-md' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </View>
  );
}
