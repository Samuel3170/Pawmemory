export type GardenStage =
  | 'tiny'
  | 'flowers'
  | 'tree'
  | 'path'
  | 'butterflies'
  | 'cherry'
  | 'pond'
  | 'sanctuary';

export const STAGE_LABELS: Record<GardenStage, string> = {
  tiny: 'Tiny Garden',
  flowers: 'First Blooms',
  tree: 'Growing Tree',
  path: 'Stone Path',
  butterflies: 'Butterfly Visit',
  cherry: 'Cherry Blossom',
  pond: 'Memorial Pond',
  sanctuary: 'Peaceful Sanctuary',
};

const THRESHOLDS: { stage: GardenStage; min: number }[] = [
  { stage: 'sanctuary', min: 22 },
  { stage: 'pond', min: 16 },
  { stage: 'cherry', min: 12 },
  { stage: 'butterflies', min: 8 },
  { stage: 'path', min: 5 },
  { stage: 'tree', min: 3 },
  { stage: 'flowers', min: 1 },
  { stage: 'tiny', min: 0 },
];

export function getRemembranceTotal(
  candleCount: number,
  flowerCount: number,
  memoryCount: number,
): number {
  return candleCount + flowerCount + memoryCount;
}

export function getGardenStage(total: number): GardenStage {
  for (const entry of THRESHOLDS) {
    if (total >= entry.min) {
      return entry.stage;
    }
  }
  return 'tiny';
}

export function getStageIndex(stage: GardenStage): number {
  const order: GardenStage[] = [
    'tiny',
    'flowers',
    'tree',
    'path',
    'butterflies',
    'cherry',
    'pond',
    'sanctuary',
  ];
  return order.indexOf(stage);
}

export function getGardenTitle(petName?: string): string {
  if (petName) {
    return `${petName}'s Garden`;
  }
  return 'My Memory Garden';
}
