import { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';
import { loopDrift } from '../utils/animations';

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
  duration: number;
};

type Props = {
  count?: number;
};

const { width: SCREEN_W } = Dimensions.get('window');

function makeParticles(count: number): Particle[] {
  const palette = [colors.roseSoft, colors.goldSoft, colors.sageSoft, '#F5EDE4'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * SCREEN_W,
    y: Math.random() * 300,
    size: 4 + Math.random() * 6,
    opacity: 0.15 + Math.random() * 0.25,
    color: palette[i % palette.length],
    duration: 14000 + Math.random() * 10000,
  }));
}

function ParticleView({ particle }: { particle: Particle }) {
  const driftX = useRef(new Animated.Value(0)).current;
  const driftY = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(particle.opacity)).current;

  useEffect(() => {
    loopDrift(driftX, 0, 40 + Math.random() * 30, particle.duration);
    loopDrift(driftY, 0, -20 - Math.random() * 15, particle.duration * 0.8);

    const twinkle = Animated.loop(
      Animated.sequence([
        Animated.timing(fade, {
          toValue: particle.opacity * 0.4,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          toValue: particle.opacity,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]),
    );
    twinkle.start();
    return () => twinkle.stop();
  }, [driftX, driftY, fade, particle]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.particle,
        {
          left: particle.x,
          top: particle.y,
          width: particle.size,
          height: particle.size * 0.7,
          backgroundColor: particle.color,
          opacity: fade,
          transform: [{ translateX: driftX }, { translateY: driftY }, { rotate: '25deg' }],
        },
      ]}
    />
  );
}

export default function FloatingParticles({ count = 5 }: Props) {
  const particles = useRef(makeParticles(count)).current;

  return (
    <View style={styles.wrap} pointerEvents="none">
      {particles.map((p) => (
        <ParticleView key={p.id} particle={p} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
    zIndex: 0,
  },
  particle: {
    position: 'absolute',
    borderRadius: 4,
  },
});
