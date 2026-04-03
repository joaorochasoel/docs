import { Text, type TextProps } from './Text';

export interface LabelProps extends Omit<TextProps, 'variant'> {}

export function Label(props: LabelProps) {
  return <Text variant="caption" className="font-medium text-[#71717a]" {...props} />;
}
