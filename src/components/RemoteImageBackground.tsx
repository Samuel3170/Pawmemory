import { ReactNode, useState } from 'react';
import {
  ImageBackground,
  ImageStyle,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { colors } from '../theme/colors';

type Props = {
  uri: string;
  style?: ViewStyle;
  imageStyle?: ImageStyle;
  overlay?: boolean;
  fallbackLabel?: string;
  children?: ReactNode;
};

export default function RemoteImageBackground({
  uri,
  style,
  imageStyle,
  overlay = true,
  fallbackLabel = '🐾',
  children,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View style={[styles.fallback, style]}>
        <View style={styles.fallbackGradientTop} />
        <View style={styles.fallbackGradientBottom} />
        {overlay ? <View style={styles.overlay} /> : null}
        <View style={styles.fallbackIconWrap}>
          <Text style={styles.fallbackIcon}>{fallbackLabel}</Text>
        </View>
        {children}
      </View>
    );
  }

  return (
    <ImageBackground
      source={{ uri }}
      style={style}
      imageStyle={imageStyle}
      onError={() => setFailed(true)}
      resizeMode="cover"
    >
      {overlay ? <View style={styles.overlay} /> : null}
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(58, 42, 31, 0.48)',
  },
  fallback: {
    backgroundColor: colors.backgroundSoft,
    overflow: 'hidden',
    position: 'relative',
  },
  fallbackGradientTop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.greenSoft,
    opacity: 0.5,
  },
  fallbackGradientBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
    backgroundColor: colors.goldSoft,
    opacity: 0.45,
  },
  fallbackIconWrap: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  fallbackIcon: {
    fontSize: 40,
    opacity: 0.35,
  },
});
