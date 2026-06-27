export type PetMemoryItem = {
  id: string;
  text: string;
  createdAt: string;
};

export type PetMemory = PetMemoryItem[];

export type PetProfile = {
  id: string;
  name: string;
  species: string;
  breed?: string;
  birthDate?: string;
  passedDate?: string;
  story?: string;
  candleCount: number;
  flowerCount: number;
  memories: PetMemory;
  createdAt: string;
  updatedAt: string;
};
