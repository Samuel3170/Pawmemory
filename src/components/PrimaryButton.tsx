import { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';
import { animatePressIn, animatePressOut } from '../utils/animations';

type Variant = 'primary' | 'secondary' | 'soft' | 'gold';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  style?: ViewStyle;
};

const variantStyles: Record<
  Variant,
  { button: ViewStyle; pressed: ViewStyle; text: { color: string } }
> = {
  primary: {
    button: { backgroundColor: colors.primary },
    pressed: { backgroundColor: colors.primaryDark },
    text: { color: colors.white },
  },
  secondary: {
    button: { backgroundColor: colors.sageDark },
    pressed: { backgroundColor: '#4A6350' },
    text: { color: colors.white },
  },
  soft: {
    button: {
      backgroundColor: colors.goldSoft,
      borderWidth: 1,
      borderColor: colors.gold,
    },
    pressed: { backgroundColor: '#E8DDB8' },
    text: { color: colors.primary },
  },
  gold: {
    button: {
      backgroundColor: colors.goldSoft,
      borderWidth: 1,
      borderColor: colors.gold,
    },
    pressed: { backgroundColor: '#E8DDB8' },
    text: { color: colors.primary },
  },
};

export default function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  style,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const v = variantStyles[variant];

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => !disabled && animatePressIn(scale)}
        onPressOut={() => !disabled && animatePressOut(scale)}
        style={({ pressed }) => [
          styles.button,
          disabled ? styles.disabledButton : v.button,
          pressed && !disabled && v.pressed,
        ]}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={17}
            color={disabled ? colors.textMuted : v.text.color}
            style={styles.icon}
          />
        ) : null}
        <Text style={[styles.text, disabled ? styles.disabledText : v.text]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: radius.md,
    paddingVertical: 13,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.15,
  },
  disabledButton: {
    backgroundColor: colors.backgroundSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  disabledText: {
    color: colors.textMuted,
  },
});
