import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '../components/Card';
import Chip from '../components/Chip';
import FloatingParticles from '../components/FloatingParticles';
import GardenPreview from '../components/GardenPreview';
import Hero from '../components/Hero';
import MemorialCard from '../components/MemorialCard';
import PrimaryButton from '../components/PrimaryButton';
import SectionHeader from '../components/SectionHeader';
import { images } from '../constants/images';
import { getPetProfile, lightCandle, placeFlower } from '../services/storage';
import type { HomeScreenProps } from '../navigation/types';
import type { PetProfile } from '../types/pet';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function HomeScreen({ navigation }: HomeScreenProps) {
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
        }
      }

      loadProfile();
      return () => {
        active = false;
      };
    }, []),
  );

  function requireProfile(onReady: () => void) {
    if (!profile) {
      navigation.navigate('CreateMemorial');
      return;
    }
    onReady();
  }

  async function handleLightCandle() {
    requireProfile(async () => {
      await lightCandle();
      setSparkle(true);
      setTimeout(() => setSparkle(false), 1000);
      navigation.navigate('Garden');
    });
  }

  async function handlePlaceFlower() {
    requireProfile(async () => {
      await placeFlower();
      setSparkle(true);
      setTimeout(() => setSparkle(false), 1000);
      navigation.navigate('Garden');
    });
  }

  function handleWriteMemory() {
    requireProfile(() => navigation.navigate('Journal'));
  }

  const heroImage = profile ? images.petPortrait : images.homeHero;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.screenWrap}>
        <FloatingParticles count={4} />
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Hero
              imageUri={heroImage}
              badge="Memory Garden"
              title="PawMemory"
              subtitle="A living memorial for the pets we never forget."
              style={styles.hero}
            />

            <Card style={styles.memorialCard} delay={120}>
              <MemorialCard
                profile={profile}
                onCreatePress={() => navigation.navigate('CreateMemorial')}
              />
            </Card>

            <SectionHeader
              title="The Garden"
              subtitle="Your memorial grows with every act of remembrance."
              style={styles.gardenHeader}
            />
            <Card animate={false} style={styles.gardenCard}>
              <GardenPreview
                candleCount={profile?.candleCount ?? 0}
                flowerCount={profile?.flowerCount ?? 0}
                memoryCount={profile?.memories.length ?? 0}
                petName={profile?.name}
                compact
                showSparkle={sparkle}
              />
            </Card>

            {loading ? (
              <ActivityIndicator color={colors.sage} style={styles.loader} />
            ) : (
              <View style={styles.actions}>
                {!profile ? (
                  <PrimaryButton
                    label="Create Memorial"
                    variant="primary"
                    icon="heart-outline"
                    onPress={() => navigation.navigate('CreateMemorial')}
                  />
                ) : null}
                <PrimaryButton
                  label="Visit Memory Garden"
                  variant="secondary"
                  icon="leaf-outline"
                  disabled={!profile}
                  onPress={() => navigation.navigate('Garden')}
                />
                <PrimaryButton
                  label="Light a Candle"
                  variant="gold"
                  icon="flame-outline"
                  onPress={handleLightCandle}
                />
              </View>
            )}

            <Card style={styles.ritualCard} delay={200}>
              <SectionHeader
                title="Today's Ritual"
                subtitle="Every act of remembrance helps your garden bloom."
              />
              <View style={styles.ritualActions}>
                <Chip
                  label="Light Candle"
                  icon="flame-outline"
                  variant="action"
                  onPress={handleLightCandle}
                />
                <Chip
                  label="Leave Flower"
                  icon="flower-outline"
                  variant="action"
                  onPress={handlePlaceFlower}
                />
                <Chip
                  label="Write Memory"
                  icon="create-outline"
                  variant="action"
                  onPress={handleWriteMemory}
                />
              </View>
            </Card>

            <Text style={styles.footer}>
              A gentle space for remembrance, comfort, and ritual.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenWrap: {
    flex: 1,
    position: 'relative',
  },
  scroll: {
    paddingBottom: spacing.lg,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  hero: {
    marginBottom: spacing.lg,
  },
  memorialCard: {
    marginBottom: spacing.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  gardenHeader: {
    marginBottom: spacing.sm,
  },
  gardenCard: {
    padding: spacing.sm,
    marginBottom: spacing.lg,
  },
  loader: {
    marginVertical: spacing.lg,
  },
  actions: {
    gap: 10,
    marginBottom: spacing.lg,
  },
  ritualCard: {
    backgroundColor: colors.sageSoft,
    borderColor: colors.sage,
    marginBottom: spacing.md,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  ritualActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  footer: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
});
