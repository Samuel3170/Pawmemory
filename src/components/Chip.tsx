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
import { animatePressIn, animatePressOut } from '../utils/animations';

type Variant = 'feature' | 'action';

type Props = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: Variant;
  onPress?: () => void;
  style?: ViewStyle;
};

export default function Chip({
  label,
  icon,
  variant = 'feature',
  onPress,
  style,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const isAction = variant === 'action' && onPress;

  const content = (
    <>
      {icon ? (
        <Ionicons
          name={icon}
          size={13}
          color={isAction ? colors.sageDark : colors.textMuted}
        />
      ) : null}
      <Text style={[styles.label, isAction && styles.actionLabel]}>{label}</Text>
    </>
  );

  if (isAction) {
    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <Pressable
          onPress={onPress}
          onPressIn={() => animatePressIn(scale)}
          onPressOut={() => animatePressOut(scale)}
          style={({ pressed }) => [
            styles.chip,
            styles.actionChip,
            pressed && styles.actionPressed,
            style,
          ]}
        >
          {content}
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <View style={[styles.chip, styles.featureChip, style]}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  featureChip: {
    backgroundColor: colors.backgroundSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionChip: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 44,
    minWidth: '30%',
    flexGrow: 1,
    justifyContent: 'center',
  },
  actionPressed: {
    backgroundColor: colors.backgroundSoft,
    borderColor: colors.sage,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  actionLabel: {
    fontSize: 13,
  },
});
