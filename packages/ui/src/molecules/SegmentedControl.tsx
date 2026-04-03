import { Pressable, Text as RNText, View } from 'react-native';
import { tv } from 'tailwind-variants';

export interface SegmentedControlOption {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

const segmentedVariants = tv({
  slots: {
    root: 'flex-row rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-1',
    item: 'flex-1 flex-row items-center justify-center gap-1 rounded-lg px-3 py-1.5',
    itemText: 'text-xs font-medium text-[#71717a]',
    badge: 'text-[10px] text-[#a1a1aa]',
  },
  variants: {
    active: {
      true: {
        item: 'bg-white',
        itemText: 'text-[#18181b]',
      },
    },
    disabled: {
      true: {
        item: 'opacity-50',
      },
    },
  },
});

export function SegmentedControl({ options, value, onValueChange, className }: SegmentedControlProps) {
  const { root, badge } = segmentedVariants();

  return (
    <View className={root({ className })}>
      {options.map((option) => {
        const active = option.value === value;
        const itemStyles = segmentedVariants({ active, disabled: option.disabled });

        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active, disabled: option.disabled }}
            disabled={option.disabled}
            onPress={() => onValueChange(option.value)}
            className={itemStyles.item()}
          >
            <RNText className={itemStyles.itemText()}>{option.label}</RNText>
            {option.badge !== undefined ? <RNText className={badge()}>{`(${option.badge})`}</RNText> : null}
          </Pressable>
        );
      })}
    </View>
  );
}
