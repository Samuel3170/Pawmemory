import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import type { CreateMemorialScreenProps } from '../navigation/types';
import { savePetProfile } from '../services/storage';
import type { PetProfile } from '../types/pet';
import { colors } from '../theme/colors';

type Props = CreateMemorialScreenProps;

export default function CreateMemorialScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [passedDate, setPassedDate] = useState('');
  const [story, setStory] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!name.trim() || !species.trim()) {
      Alert.alert('Missing details', 'Please add your pet’s name and type.');
      return;
    }

    setSaving(true);
    const now = new Date().toISOString();
    const profile: PetProfile = {
      id: Date.now().toString(),
      name: name.trim(),
      species: species.trim(),
      birthDate: birthDate.trim() || undefined,
      passedDate: passedDate.trim() || undefined,
      story: story.trim() || undefined,
      candleCount: 0,
      flowerCount: 0,
      memories: [],
      createdAt: now,
      updatedAt: now,
    };

    await savePetProfile(profile);
    setSaving(false);
    navigation.replace('MainTabs', { screen: 'Garden' });
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.lead}>
        Create a quiet place to honor their life and the love you still carry.
      </Text>

      <AppCard style={styles.photoCard}>
        <PhotoPlaceholder label="Add a photo of your pet" />
      </AppCard>

      <AppCard style={styles.formCard}>
        <Field label="Pet name" value={name} onChangeText={setName} placeholder="e.g. Luna" />
        <Field
          label="Pet type"
          value={species}
          onChangeText={setSpecies}
          placeholder="e.g. Dog, Cat, Rabbit"
        />
        <Field
          label="Birthday"
          value={birthDate}
          onChangeText={setBirthDate}
          placeholder="Optional"
        />
        <Field
          label="Date passed"
          value={passedDate}
          onChangeText={setPassedDate}
          placeholder="Optional"
        />
        <Field
          label="Favorite memory"
          value={story}
          onChangeText={setStory}
          placeholder="A moment that still makes you smile..."
          multiline
        />
      </AppCard>

      <AppButton
        label={saving ? 'Saving...' : 'Save Memorial'}
        onPress={handleSave}
        disabled={saving}
        style={styles.saveButton}
      />
    </ScrollView>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
};

function Field({ label, value, onChangeText, placeholder, multiline }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        style={[styles.input, multiline && styles.inputMultiline]}
      />
    </View>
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
  lead: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textMuted,
    marginBottom: 20,
  },
  photoCard: {
    marginBottom: 16,
    padding: 16,
  },
  formCard: {
    marginBottom: 24,
    gap: 16,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.backgroundSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: 4,
  },
});
