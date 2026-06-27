import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import Card from '../components/Card';
import GardenPreview from '../components/GardenPreview';
import Hero from '../components/Hero';
import PrimaryButton from '../components/PrimaryButton';
import SectionHeader from '../components/SectionHeader';
import { images } from '../constants/images';
import type { GardenScreenProps } from '../navigation/types';
import {
  getPetProfile,
  lightCandle,
  placeFlower,
} from '../services/storage';
import type { PetProfile } from '../types/pet';
import { colors } from '../theme/colors';
import { STAGE_LABELS, getGardenStage, getRemembranceTotal } from '../utils/gardenProgression';
import { spacing } from '../theme/spacing';

export default function MemoryGardenScreen({ navigation }: GardenScreenProps) {
  const [profile, setProfile] = useState<PetProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [sparkle, setSparkle] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadProfile() {
        setLoading(true);
        const saved = await getPetProfile();
        if (active) {
          setProfile(saved);
          setLoading(false);
          if (!saved) {
            navigation.navigate('CreateMemorial');
          }
        }
      }

      loadProfile();
      return () => {
        active = false;
      };
    }, [navigation]),
  );

  async function handleLightCandle() {
    const updated = await lightCandle();
    if (updated) {
      setProfile(updated);
      setSparkle(true);
      setTimeout(() => setSparkle(false), 1000);
    }
  }

  async function handlePlaceFlower() {
    const updated = await placeFlower();
    if (updated) {
      setProfile(updated);
      setSparkle(true);
      setTimeout(() => setSparkle(false), 1000);
    }
  }

  if (loading || !profile) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.sage} size="large" />
      </View>
    );
  }

  const total = getRemembranceTotal(
    profile.candleCount,
    profile.flowerCount,
    profile.memories.length,
  );
  const stage = getGardenStage(total);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.page}>
        <Hero
          imageUri={images.gardenMood}
          badge="Memory Garden"
          title={`${profile.name}'s Garden`}
          subtitle="Your garden grows with every memory."
          style={styles.heroBanner}
        />

        <Card style={styles.gardenCard} animate={false}>
          <GardenPreview
            petName={profile.name}
            candleCount={profile.candleCount}
            flowerCount={profile.flowerCount}
            memoryCount={profile.memories.length}
            showSparkle={sparkle}
          />
        </Card>

        <View style={styles.statsRow}>
          <StatPill label="Candles" value={profile.candleCount} color={colors.goldSoft} />
          <StatPill label="Flowers" value={profile.flowerCount} color={colors.roseSoft} />
          <StatPill label="Memories" value={profile.memories.length} color={colors.sageSoft} />
        </View>

        <Card style={styles.stageCard} delay={100}>
          <Text style={styles.stageEyebrow}>Garden Progress</Text>
          <Text style={styles.stageName}>{STAGE_LABELS[stage]}</Text>
          <Text style={styles.stageHint}>
            {total} acts of remembrance so far
          </Text>
        </Card>

        {profile.story ? (
          <Card style={styles.storyCard} delay={160}>
            <Text style={styles.storyLabel}>A favorite memory</Text>
            <Text style={styles.storyText}>{profile.story}</Text>
          </Card>
        ) : null}

        <SectionHeader title="Daily Rituals" style={styles.sectionHeader} />
        <View style={styles.actions}>
          <PrimaryButton
            label="Light Candle"
            variant="gold"
            icon="flame-outline"
            onPress={handleLightCandle}
          />
          <PrimaryButton
            label="Place Flower"
            variant="secondary"
            icon="flower-outline"
            onPress={handlePlaceFlower}
          />
          <PrimaryButton
            label="Write Memory"
            variant="primary"
            icon="create-outline"
            onPress={() => navigation.navigate('Journal')}
          />
        </View>
      </View>
    </ScrollView>
  );
}

function StatPill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[styles.statPill, { backgroundColor: color }]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  page: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  heroBanner: {
    marginBottom: spacing.lg,
  },
  gardenCard: {
    padding: spacing.sm,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },
  statPill: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  stageCard: {
    marginBottom: spacing.lg,
    paddingVertical: spacing.lg,
  },
  stageEyebrow: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.sageDark,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  stageName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  stageHint: {
    fontSize: 13,
    color: colors.textMuted,
  },
  storyCard: {
    marginBottom: spacing.lg,
  },
  storyLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.rose,
    marginBottom: 8,
  },
  storyText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  actions: {
    gap: 10,
  },
});
