import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Badge, type BadgeProps } from '../atoms/Badge';
import { Checkbox } from '../atoms/Checkbox';
import { Text } from '../atoms/Text';
import { Card } from './Card';

export interface SelectionCardProps {
  selected: boolean;
  onSelectedChange: (selected: boolean) => void;
  title: string;
  subtitle?: string;
  description?: string;
  badgeLabel?: string;
  badgeVariant?: BadgeProps['variant'];
  footer?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function SelectionCard({
  selected,
  onSelectedChange,
  title,
  subtitle,
  description,
  badgeLabel,
  badgeVariant = 'default',
  footer,
  trailing,
  disabled = false,
  className,
}: SelectionCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => onSelectedChange(!selected)}
    >
      <Card padding="md" className={['gap-3', disabled ? 'opacity-60' : '', className].filter(Boolean).join(' ')}>
        <View className="flex-row items-start gap-3">
          <Checkbox
            checked={selected}
            disabled={disabled}
            onCheckedChange={onSelectedChange}
            accessibilityLabel={title}
          />

          <View className="flex-1 gap-0.5">
            <Text className="text-sm font-medium text-[#18181b]">{title}</Text>
            {subtitle ? <Text variant="caption">{subtitle}</Text> : null}
            {description ? <Text variant="caption">{description}</Text> : null}
          </View>

          {badgeLabel ? <Badge variant={badgeVariant} label={badgeLabel} /> : null}
          {trailing}
        </View>

        {footer ? <View className="border-t border-[#f4f4f5] pt-2">{footer}</View> : null}
      </Card>
    </Pressable>
  );
}
