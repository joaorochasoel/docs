import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '../atoms/Text';

export interface TopAppBarProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  bordered?: boolean;
  className?: string;
}

export function TopAppBar({
  title,
  subtitle,
  leading,
  trailing,
  bordered = true,
  className,
}: TopAppBarProps) {
  return (
    <View
      className={[
        'flex-row items-center gap-3 bg-white px-4 pb-4 pt-12',
        bordered ? 'border-b border-[#e4e4e7]' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {leading ? <View>{leading}</View> : null}

      <View className="flex-1">
        <Text variant="caption" className="text-sm font-semibold text-[#18181b]">{title}</Text>
        {subtitle ? <Text variant="caption">{subtitle}</Text> : null}
      </View>

      {trailing ? <View>{trailing}</View> : null}
    </View>
  );
}
