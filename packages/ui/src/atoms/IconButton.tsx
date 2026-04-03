import type { ReactNode } from 'react';
import { Pressable, Text as RNText, type PressableProps } from 'react-native';
import { tv } from 'tailwind-variants';

const iconButtonVariants = tv({
  slots: {
    button: 'items-center justify-center rounded-lg active:opacity-80',
    text: 'text-[#71717a] text-sm',
  },
  variants: {
    variant: {
      ghost: {
        button: 'bg-transparent',
      },
      outline: {
        button: 'bg-white border border-[#e4e4e7]',
      },
      solid: {
        button: 'bg-[#18181b]',
        text: 'text-white',
      },
    },
    size: {
      sm: {
        button: 'h-8 w-8',
      },
      md: {
        button: 'h-10 w-10',
      },
      lg: {
        button: 'h-11 w-11',
      },
    },
    disabled: {
      true: {
        button: 'opacity-50',
      },
    },
  },
  defaultVariants: {
    variant: 'ghost',
    size: 'md',
    disabled: false,
  },
});

export interface IconButtonProps extends PressableProps {
  icon?: ReactNode;
  label?: string;
  variant?: 'ghost' | 'outline' | 'solid';
  size?: 'sm' | 'md' | 'lg';
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className,
  ...props
}: IconButtonProps) {
  const isDisabled = Boolean(disabled);
  const { button, text } = iconButtonVariants({ variant, size, disabled: isDisabled });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? label}
      disabled={isDisabled}
      className={button({ className })}
      {...props}
    >
      {icon ?? (label ? <RNText className={text()}>{label}</RNText> : null)}
    </Pressable>
  );
}
