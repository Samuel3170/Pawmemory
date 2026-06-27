import { Animated, Easing } from 'react-native';

export function useSpringScale() {
  return new Animated.Value(1);
}

export function animatePressIn(scale: Animated.Value) {
  Animated.spring(scale, {
    toValue: 0.97,
    useNativeDriver: true,
    speed: 50,
    bounciness: 4,
  }).start();
}

export function animatePressOut(scale: Animated.Value) {
  Animated.spring(scale, {
    toValue: 1,
    useNativeDriver: true,
    speed: 40,
    bounciness: 6,
  }).start();
}

export function fadeInUp(
  opacity: Animated.Value,
  translateY: Animated.Value,
  delay = 0,
) {
  Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 480,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }),
    Animated.timing(translateY, {
      toValue: 0,
      duration: 480,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }),
  ]).start();
}

export function createFadeInUpValues() {
  return {
    opacity: new Animated.Value(0),
    translateY: new Animated.Value(14),
  };
}

export function loopSway(value: Animated.Value, amount = 3, duration = 3200) {
  const anim = Animated.loop(
    Animated.sequence([
      Animated.timing(value, {
        toValue: amount,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: -amount,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ]),
  );
  anim.start();
  return anim;
}

export function loopDrift(value: Animated.Value, from: number, to: number, duration = 12000) {
  value.setValue(from);
  const anim = Animated.loop(
    Animated.timing(value, {
      toValue: to,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
  );
  anim.start();
  return anim;
}

export function loopFlicker(value: Animated.Value) {
  const flicker = () => {
    Animated.sequence([
      Animated.timing(value, {
        toValue: 0.7 + Math.random() * 0.3,
        duration: 80 + Math.random() * 120,
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: 0.85 + Math.random() * 0.15,
        duration: 100 + Math.random() * 150,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) flicker();
    });
  };
  flicker();
}

export function loopPulse(value: Animated.Value, min = 0.92, max = 1.08, duration = 2400) {
  const anim = Animated.loop(
    Animated.sequence([
      Animated.timing(value, {
        toValue: max,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: min,
        duration,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ]),
  );
  anim.start();
  return anim;
}

export function loopZoom(value: Animated.Value) {
  value.setValue(1);
  const anim = Animated.loop(
    Animated.sequence([
      Animated.timing(value, {
        toValue: 1.06,
        duration: 14000,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(value, {
        toValue: 1,
        duration: 14000,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ]),
  );
  anim.start();
  return anim;
}
