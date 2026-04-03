import type { ReactNode } from 'react';
import { Pressable, View, type PressableProps } from 'react-native';
import { tv } from 'tailwind-variants';

import { Text } from '../atoms/Text';

const listItemVariants = tv({
  slots: {
    root: 'w-full flex-row items-start gap-3 rounded-lg border border-transparent px-3 py-2.5',
    content: 'flex-1 gap-0.5',
    leading: 'pt-0.5',
    trailing: 'ml-2 items-center justify-center',
    title: 'text-sm font-medium text-[#18181b]',
    subtitle: 'text-xs text-[#71717a]',
    meta: 'text-[11px] text-[#a1a1aa]',
  },
  variants: {
    selectable: {
      true: {
        root: 'active:opacity-80',
      },
    },
    selected: {
      true: {
        root: 'border-[#e4e4e7] bg-[#fafafa]',
      },
    },
    disabled: {
      true: {
        root: 'opacity-50',
      },
    },
  },
  defaultVariants: {
    selectable: false,
    selected: false,
    disabled: false,
  },
});

export interface ListItemProps extends Omit<PressableProps, 'children'> {
  title: string;
  subtitle?: string;
  meta?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
}

export function ListItem({
  title,
  subtitle,
  meta,
  leading,
  trailing,
  selected = false,
  disabled = false,
  onPress,
  className,
  ...props
}: ListItemProps) {
  const selectable = Boolean(onPress);
  const { root, content, leading: leadingStyles, trailing: trailingStyles, title: titleStyles, subtitle: subtitleStyles, meta: metaStyles } =
    listItemVariants({ selectable, selected, disabled });

  return (
    <Pressable
      accessibilityRole={selectable ? 'button' : undefined}
      disabled={disabled}
      onPress={onPress}
      className={root({ className })}
      {...props}
    >
      {leading ? <View className={leadingStyles()}>{leading}</View> : null}
      <View className={content()}>
        <Text className={titleStyles()}>{title}</Text>
        {subtitle ? <Text className={subtitleStyles()}>{subtitle}</Text> : null}
        {meta ? <Text className={metaStyles()}>{meta}</Text> : null}
      </View>
      {trailing ? <View className={trailingStyles()}>{trailing}</View> : null}
    </Pressable>
  );
}
