import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import type { JournalScreenProps } from '../navigation/types';
import { addMemory, getPetProfile } from '../services/storage';
import type { PetMemoryItem, PetProfile } from '../types/pet';
import { colors } from '../theme/colors';

type Props = JournalScreenProps;

export default function MemoryJournalScreen({ navigation }: Props) {
  const [profile, setProfile] = useState<PetProfile | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  async function handleSave() {
    if (!text.trim()) {
      return;
    }

    setSaving(true);
    const updated = await addMemory(text);
    if (updated) {
      setProfile(updated);
      setText('');
    }
    setSaving(false);
  }

  if (loading || !profile) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.green} size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <AppCard style={styles.promptCard}>
        <Text style={styles.promptLabel}>Today&apos;s reflection</Text>
        <Text style={styles.prompt}>
          What is one thing you miss about them today?
        </Text>
      </AppCard>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Write freely. This space is just for you."
        placeholderTextColor={colors.textMuted}
        multiline
        style={styles.input}
      />

      <AppButton
        label={saving ? 'Saving...' : 'Save Memory'}
        onPress={handleSave}
        disabled={saving || !text.trim()}
        style={styles.saveButton}
      />

      <Text style={styles.sectionTitle}>Saved memories</Text>
      {profile.memories.length === 0 ? (
        <AppCard>
          <Text style={styles.emptyText}>
            Your journal is empty. Each memory you write helps your garden grow.
          </Text>
        </AppCard>
      ) : (
        profile.memories.map((memory) => (
          <MemoryCard key={memory.id} memory={memory} />
        ))
      )}
    </ScrollView>
  );
}

function MemoryCard({ memory }: { memory: PetMemoryItem }) {
  const date = new Date(memory.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <AppCard style={styles.memoryCard}>
      <Text style={styles.memoryDate}>{date}</Text>
      <Text style={styles.memoryText}>{memory.text}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  promptCard: {
    marginBottom: 16,
    backgroundColor: colors.roseSoft,
    borderColor: colors.rose,
  },
  promptLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.rose,
    marginBottom: 8,
  },
  prompt: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    minHeight: 140,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  saveButton: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
  },
  memoryCard: {
    marginBottom: 12,
  },
  memoryDate: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 8,
  },
  memoryText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
});
