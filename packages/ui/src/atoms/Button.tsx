import type { ReactNode } from 'react';
import { Pressable, Text as RNText, type PressableProps } from 'react-native';
import { tv } from 'tailwind-variants';

const buttonVariants = tv({
  slots: {
    button: 'items-center justify-center rounded-xl px-4 py-2.5 active:opacity-80',
    text: 'text-sm font-semibold',
  },
  variants: {
    variant: {
      primary: {
        button: 'bg-[#18181b]',
        text: 'text-white',
      },
      secondary: {
        button: 'bg-[#fafafa] border border-[#e4e4e7]',
        text: 'text-[#18181b]',
      },
      outline: {
        button: 'bg-transparent border border-[#e4e4e7]',
        text: 'text-[#71717a]',
      },
      danger: {
        button: 'bg-[#ef4444]',
        text: 'text-white',
      },
    },
    size: {
      sm: {
        button: 'px-3 py-2',
        text: 'text-xs',
      },
      md: {
        button: 'px-4 py-2.5',
        text: 'text-sm',
      },
      lg: {
        button: 'px-5 py-3',
        text: 'text-base',
      },
    },
    fullWidth: {
      true: {
        button: 'w-full',
      },
    },
    disabled: {
      true: {
        button: 'opacity-60',
      },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false,
  },
});

export interface ButtonProps extends PressableProps {
  children?: ReactNode;
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  children,
  label,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled);
  const { button, text } = buttonVariants({ variant, size, fullWidth, disabled: isDisabled });
  const content = children ?? label;

  return (
    <Pressable
      disabled={isDisabled}
      className={button({ className })}
      {...props}
    >
      {typeof content === 'string' ? <RNText className={text()}>{content}</RNText> : content}
    </Pressable>
  );
}
