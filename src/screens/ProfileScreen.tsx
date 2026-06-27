import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import type { ProfileScreenProps } from '../navigation/types';
import { getPetProfile } from '../services/storage';
import type { PetProfile } from '../types/pet';
import { colors } from '../theme/colors';

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const [profile, setProfile] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadProfile() {
        setLoading(true);
        const saved = await getPetProfile();
        if (active) {
          setProfile(saved);
          setLoading(false);
        }
      }

      loadProfile();
      return () => {
        active = false;
      };
    }, []),
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.green} size="large" />
      </View>
    );
  }

  if (!profile) {
    return (
      <ScrollView contentContainerStyle={styles.emptyContent}>
        <AppCard style={styles.card}>
          <PhotoPlaceholder
            size="memorial"
            label="No memorial yet"
            subtext="Create a gentle space to honor your companion."
          />
          <AppButton
            label="Create Memorial"
            onPress={() => navigation.navigate('CreateMemorial')}
            style={styles.button}
          />
        </AppCard>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <AppCard style={styles.card}>
        <PhotoPlaceholder size="memorial" label={profile.name} imageUri={undefined} />
        <View style={styles.details}>
          <DetailRow label="Type" value={profile.species} />
          {profile.birthDate ? (
            <DetailRow label="Birthday" value={profile.birthDate} />
          ) : null}
          {profile.passedDate ? (
            <DetailRow label="Date passed" value={profile.passedDate} />
          ) : null}
        </View>
      </AppCard>

      <View style={styles.statsRow}>
        <StatPill label="Candles" value={profile.candleCount} />
        <StatPill label="Flowers" value={profile.flowerCount} />
        <StatPill label="Memories" value={profile.memories.length} />
      </View>

      {profile.story ? (
        <AppCard style={styles.storyCard}>
          <Text style={styles.storyLabel}>Favorite memory</Text>
          <Text style={styles.storyText}>{profile.story}</Text>
        </AppCard>
      ) : null}

      <AppButton
        label="Visit Memory Garden"
        variant="secondary"
        onPress={() => navigation.navigate('Garden')}
        style={styles.button}
      />
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function StatPill({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  emptyContent: {
    padding: 16,
    flexGrow: 1,
    justifyContent: 'center',
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  card: {
    marginBottom: 14,
    paddingVertical: 16,
  },
  details: {
    marginTop: 12,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textMuted,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  statPill: {
    flex: 1,
    backgroundColor: colors.backgroundSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  storyCard: {
    marginBottom: 14,
  },
  storyLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.rose,
    marginBottom: 6,
  },
  storyText: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
  },
  button: {
    marginTop: 8,
  },
});
