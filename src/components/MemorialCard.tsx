import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { images } from '../constants/images';
import Chip from './Chip';
import { colors } from '../theme/colors';
import { formatYearsTogether } from '../utils/petHelpers';
import type { PetProfile } from '../types/pet';

type Props = {
  profile: PetProfile | null;
  onCreatePress: () => void;
};

export default function MemorialCard({ profile, onCreatePress }: Props) {
  if (!profile) {
    return (
      <Pressable onPress={onCreatePress}>
        <View style={styles.emptyWrap}>
          <View style={styles.emptyPhoto}>
            <Text style={styles.emptyIcon}>🐾</Text>
          </View>
          <Text style={styles.emptyTitle}>Begin Your Memorial</Text>
          <Text style={styles.emptySubtext}>
            Create a peaceful space for their story, photos, and memories.
          </Text>
          <View style={styles.chips}>
            <Chip label="Photos" icon="camera-outline" />
            <Chip label="Memories" icon="create-outline" />
            <Chip label="Candles" icon="flame-outline" />
            <Chip label="Flowers" icon="flower-outline" />
          </View>
        </View>
      </Pressable>
    );
  }

  const years = formatYearsTogether(profile.birthDate, profile.passedDate);

  return (
    <View style={styles.wrap}>
      <Text style={styles.sectionLabel}>My Memorial</Text>
      <PetPhoto name={profile.name} />
      <Text style={styles.name}>{profile.name}</Text>
      {years ? <Text style={styles.years}>{years}</Text> : null}
      <Text style={styles.quote}>
        Forever loved.{'\n'}Forever remembered.
      </Text>
      <View style={styles.chips}>
        <Chip label="Photos" icon="camera-outline" />
        <Chip label="Memories" icon="create-outline" />
        <Chip label="Candles" icon="flame-outline" />
        <Chip label="Flowers" icon="flower-outline" />
      </View>
    </View>
  );
}

function PetPhoto({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.photoRing}>
      {failed ? (
        <View style={styles.photoFallback}>
          <Text style={styles.photoFallbackText}>🐾</Text>
        </View>
      ) : (
        <Image
          source={{ uri: images.petPortrait }}
          style={styles.photo}
          accessibilityLabel={`Photo of ${name}`}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  sectionLabel: {
    alignSelf: 'flex-start',
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  photoRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.gold,
    overflow: 'hidden',
    marginBottom: 12,
    backgroundColor: colors.backgroundSoft,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.roseSoft,
  },
  photoFallbackText: {
    fontSize: 28,
    opacity: 0.5,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  years: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 10,
  },
  quote: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.rose,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  emptyPhoto: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.backgroundSoft,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyIcon: {
    fontSize: 28,
    opacity: 0.45,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  emptySubtext: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
    marginBottom: 14,
  },
});
