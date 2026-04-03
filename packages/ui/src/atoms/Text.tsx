import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { tv } from 'tailwind-variants';

const textVariants = tv({
  base: 'text-[#18181b]',
  variants: {
    variant: {
      heading: 'text-2xl font-semibold text-[#18181b]',
      subheading: 'text-xl font-semibold text-[#18181b]',
      body: 'text-sm text-[#71717a]',
      caption: 'text-xs text-[#71717a]',
      micro: 'text-[11px] text-[#a1a1aa]',
    },
  },
  defaultVariants: {
    variant: 'body',
  },
});

export type TextVariant = 'heading' | 'subheading' | 'body' | 'caption' | 'micro';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
}

export function Text({ variant = 'body', className, ...props }: TextProps) {
  return <RNText className={textVariants({ variant, className })} {...props} />;
}
