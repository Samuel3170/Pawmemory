/**
 * Placeholder architecture for future ambient soundscapes.
 * Not implemented in MVP — wire up expo-av or similar when ready.
 */

export type AmbientSoundId = 'wind' | 'birds' | 'rain' | 'piano';

export type AmbientSound = {
  id: AmbientSoundId;
  label: string;
  description: string;
  enabled: boolean;
};

export const AMBIENT_SOUNDS: AmbientSound[] = [
  {
    id: 'wind',
    label: 'Gentle Wind',
    description: 'Soft breeze through the garden',
    enabled: false,
  },
  {
    id: 'birds',
    label: 'Morning Birds',
    description: 'Distant birdsong at dawn',
    enabled: false,
  },
  {
    id: 'rain',
    label: 'Soft Rain',
    description: 'Light rainfall on leaves',
    enabled: false,
  },
  {
    id: 'piano',
    label: 'Soft Piano',
    description: 'Calm, reflective melody',
    enabled: false,
  },
];

export async function playAmbientSound(_id: AmbientSoundId): Promise<void> {
  // Future: load and play audio asset
}

export async function stopAmbientSound(_id: AmbientSoundId): Promise<void> {
  // Future: stop audio playback
}

export async function stopAllAmbientSounds(): Promise<void> {
  // Future: stop all active soundscapes
}
