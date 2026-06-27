import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { images } from '../constants/images';
import { colors } from '../theme/colors';

type Props = {
  label?: string;
  subtext?: string;
  size?: 'hero' | 'form' | 'memorial';
  imageUri?: string;
  onPress?: () => void;
};

export default function PhotoPlaceholder({
  label = 'Add a photo',
  subtext,
  size = 'form',
  imageUri,
  onPress,
}: Props) {
  if (size === 'memorial') {
    const content = <MemorialPhoto label={label} subtext={subtext} imageUri={imageUri} />;

    if (onPress) {
      return (
        <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
          {content}
        </Pressable>
      );
    }

    return content;
  }

  const isHero = size === 'hero';

  const content = (
    <View style={[styles.frame, isHero ? styles.hero : styles.form]}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>🐾</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.hint}>Photo coming soon</Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        {content}
      </Pressable>
    );
  }

  return content;
}

type MemorialPhotoProps = {
  label: string;
  subtext?: string;
  imageUri?: string;
};

function MemorialPhoto({ label, subtext, imageUri }: MemorialPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.memorialCard}>
      <View style={styles.memorialPhotoRing}>
        {/* Replace petPortrait URL with user-uploaded pet photo */}
        {failed ? (
          <View style={styles.memorialFallback}>
            <Text style={styles.memorialFallbackIcon}>🐾</Text>
          </View>
        ) : (
          <Image
            source={{ uri: imageUri ?? images.petPortrait }}
            style={styles.memorialPhoto}
            onError={() => setFailed(true)}
          />
        )}
        <View style={styles.pawBadge}>
          <Text style={styles.pawIcon}>🐾</Text>
        </View>
      </View>
      <Text style={styles.memorialTitle}>{label}</Text>
      {subtext ? <Text style={styles.memorialSubtext}>{subtext}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  memorialCard: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  memorialPhotoRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: colors.gold,
    overflow: 'hidden',
    marginBottom: 10,
    position: 'relative',
    backgroundColor: colors.backgroundSoft,
  },
  memorialPhoto: {
    width: '100%',
    height: '100%',
  },
  memorialFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.roseSoft,
  },
  memorialFallbackIcon: {
    fontSize: 28,
    opacity: 0.6,
  },
  pawBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.roseSoft,
    borderWidth: 2,
    borderColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pawIcon: {
    fontSize: 14,
  },
  memorialTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  memorialSubtext: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
  },
  frame: {
    backgroundColor: colors.backgroundSoft,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    height: 200,
    width: '100%',
  },
  form: {
    height: 160,
    width: '100%',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.roseSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  icon: {
    fontSize: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  hint: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  pressed: {
    opacity: 0.85,
  },
});
