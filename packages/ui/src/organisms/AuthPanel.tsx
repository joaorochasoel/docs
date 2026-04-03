import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Card } from '../molecules/Card';
import { Text } from '../atoms/Text';

export interface AuthPanelProps {
  brand?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
}

export function AuthPanel({
  brand = 'Nome do App',
  title,
  description,
  children,
  footer,
}: AuthPanelProps) {
  return (
    <Card className="max-w-[460px] w-full" variant="elevated">
      <View className="gap-1.5">
        <Text variant="micro" className="uppercase tracking-wide">{brand}</Text>
        <Text variant="subheading">{title}</Text>
        {description ? <Text variant="caption">{description}</Text> : null}
      </View>

      <View className="mt-6 gap-3">{children}</View>

      {footer ? <View className="mt-5">{footer}</View> : null}
    </Card>
  );
}
