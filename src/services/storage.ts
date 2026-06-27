import AsyncStorage from '@react-native-async-storage/async-storage';

import type { PetProfile } from '../types/pet';

const PET_PROFILE_KEY = '@pawmemory/pet_profile';

export async function savePetProfile(profile: PetProfile): Promise<void> {
  await AsyncStorage.setItem(PET_PROFILE_KEY, JSON.stringify(profile));
}

export async function getPetProfile(): Promise<PetProfile | null> {
  const raw = await AsyncStorage.getItem(PET_PROFILE_KEY);
  if (!raw) {
    return null;
  }

  return JSON.parse(raw) as PetProfile;
}

export async function updatePetProfile(
  updates: Partial<PetProfile>,
): Promise<PetProfile | null> {
  const existing = await getPetProfile();
  if (!existing) {
    return null;
  }

  const updated: PetProfile = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await savePetProfile(updated);
  return updated;
}

export async function clearPetProfile(): Promise<void> {
  await AsyncStorage.removeItem(PET_PROFILE_KEY);
}

export async function addMemory(text: string): Promise<PetProfile | null> {
  const existing = await getPetProfile();
  if (!existing || !text.trim()) {
    return null;
  }

  const memory = {
    id: Date.now().toString(),
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };

  return updatePetProfile({
    memories: [memory, ...existing.memories],
  });
}

export async function lightCandle(): Promise<PetProfile | null> {
  const existing = await getPetProfile();
  if (!existing) {
    return null;
  }

  return updatePetProfile({ candleCount: existing.candleCount + 1 });
}

export async function placeFlower(): Promise<PetProfile | null> {
  const existing = await getPetProfile();
  if (!existing) {
    return null;
  }

  return updatePetProfile({ flowerCount: existing.flowerCount + 1 });
}
