import type { ComponentType, ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

export interface IconRendererProps {
  size?: number;
  color?: string;
  className?: string;
}

export interface IconProps extends ViewProps {
  icon?: ComponentType<IconRendererProps>;
  children?: ReactNode;
  size?: number;
  color?: string;
}

export function Icon({
  icon: IconComponent,
  children,
  size = 18,
  color = '#71717a',
  className,
  ...props
}: IconProps) {
  return (
    <View className={['items-center justify-center', className].filter(Boolean).join(' ')} {...props}>
      {IconComponent ? <IconComponent size={size} color={color} /> : children}
    </View>
  );
}
