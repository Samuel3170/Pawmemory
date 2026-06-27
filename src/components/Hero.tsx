import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  ImageStyle,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';
import { createFadeInUpValues, fadeInUp, loopZoom } from '../utils/animations';

type Props = {
  imageUri: string;
  badge?: string;
  title: string;
  subtitle: string;
  style?: ViewStyle;
  imageStyle?: ImageStyle;
  children?: ReactNode;
};

export default function Hero({
  imageUri,
  badge,
  title,
  subtitle,
  style,
  imageStyle,
  children,
}: Props) {
  const [failed, setFailed] = useState(false);
  const zoom = useRef(new Animated.Value(1)).current;
  const { opacity, translateY } = useRef(createFadeInUpValues()).current;

  useEffect(() => {
    fadeInUp(opacity, translateY, 80);
    const zoomAnim = loopZoom(zoom);
    return () => zoomAnim.stop();
  }, [opacity, translateY, zoom]);

  const overlays = (
    <>
      <View style={styles.warmGlow} />
      <View style={styles.gradientBottom} />
      <View style={[styles.vignetteEdge, styles.vignetteTop]} />
      <View style={[styles.vignetteEdge, styles.vignetteBottom]} />
      <View style={[styles.vignetteEdge, styles.vignetteLeft]} />
      <View style={[styles.vignetteEdge, styles.vignetteRight]} />
    </>
  );

  const inner = (
    <>
      {overlays}
      <Animated.View
        style={[
          styles.content,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        {children}
      </Animated.View>
    </>
  );

  if (failed) {
    return (
      <View style={[styles.container, style]}>
        <Animated.View
          style={[StyleSheet.absoluteFill, { transform: [{ scale: zoom }] }]}
        >
          <View style={styles.fallbackSky} />
          <View style={styles.fallbackGround} />
        </Animated.View>
        {inner}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: zoom }] }]}>
        <ImageBackground
          source={{ uri: imageUri }}
          style={StyleSheet.absoluteFill}
          imageStyle={[styles.image, imageStyle]}
          onError={() => setFailed(true)}
          resizeMode="cover"
        />
      </Animated.View>
      {inner}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 144,
    borderRadius: radius.lg,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  image: {
    borderRadius: radius.lg,
  },
  gradientBottom: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  warmGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(201, 169, 98, 0.14)',
  },
  vignetteEdge: {
    position: 'absolute',
    backgroundColor: colors.vignette,
  },
  vignetteTop: {
    top: 0,
    left: 0,
    right: 0,
    height: 32,
    opacity: 0.5,
  },
  vignetteBottom: {
    bottom: 0,
    left: 0,
    right: 0,
    height: 48,
    opacity: 0.65,
  },
  vignetteLeft: {
    top: 0,
    bottom: 0,
    left: 0,
    width: 24,
    opacity: 0.35,
  },
  vignetteRight: {
    top: 0,
    bottom: 0,
    right: 0,
    width: 24,
    opacity: 0.35,
  },
  fallbackSky: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.skyTop,
  },
  fallbackGround: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '45%',
    backgroundColor: colors.grass,
    opacity: 0.6,
  },
  content: {
    padding: 18,
    zIndex: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.32)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255, 255, 255, 0.9)',
    maxWidth: 300,
  },
});
