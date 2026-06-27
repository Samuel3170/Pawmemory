import { ReactNode, useEffect, useRef } from 'react';
import { Animated, StyleSheet, ViewStyle } from 'react-native';

import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';
import { createFadeInUpValues, fadeInUp } from '../utils/animations';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  animate?: boolean;
  delay?: number;
};

export default function Card({ children, style, animate = true, delay = 0 }: Props) {
  const { opacity, translateY } = useRef(createFadeInUpValues()).current;

  useEffect(() => {
    if (animate) {
      fadeInUp(opacity, translateY, delay);
    } else {
      opacity.setValue(1);
      translateY.setValue(0);
    }
  }, [animate, delay, opacity, translateY]);

  return (
    <Animated.View
      style={[
        styles.card,
        style,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  },
});
