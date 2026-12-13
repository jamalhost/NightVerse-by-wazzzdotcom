import type { Language } from '../../types';

export type IngredientId = 'moonleaf' | 'stardust' | 'nightdew' | 'ember';

export interface IngredientDef {
  id: IngredientId;
  name: Record<Language, string>;
  color: string;
}

export const POTION_INGREDIENTS: IngredientDef[] = [
  { id: 'moonleaf', name: { id: 'Daun Bulan', en: 'Moonleaf' }, color: '#6EB4FF' },
  { id: 'stardust', name: { id: 'Debu Bintang', en: 'Stardust' }, color: '#A78BFA' },
  { id: 'nightdew', name: { id: 'Embun Malam', en: 'Nightdew' }, color: '#4ADE80' },
  { id: 'ember', name: { id: 'Bara Senja', en: 'Dusk Ember' }, color: '#FB7185' },
];

export interface PotionOrder {
  level: number;
  name: Record<Language, string>;
  recipe: Record<IngredientId, number>;
  idealTempMin: number;
  idealTempMax: number;
  reward: number;
}

export const POTION_ORDERS: PotionOrder[] = [
  {
    level: 1,
    name: { id: 'Level 1 · Teh Cahaya Bulan', en: 'Level 1 · Moonlit Tea' },
    recipe: { moonleaf: 2, stardust: 0, nightdew: 1, ember: 0 },
    idealTempMin: 40,
    idealTempMax: 70,
    reward: 100,
  },
  {
    level: 2,
    name: { id: 'Level 2 · Eliksir Bintang', en: 'Level 2 · Starlight Elixir' },
    recipe: { moonleaf: 1, stardust: 2, nightdew: 1, ember: 0 },
    idealTempMin: 45,
    idealTempMax: 72,
    reward: 130,
  },
  {
    level: 3,
    name: { id: 'Level 3 · Kabut Zamrud', en: 'Level 3 · Emerald Mist' },
    recipe: { moonleaf: 2, stardust: 1, nightdew: 2, ember: 0 },
    idealTempMin: 50,
    idealTempMax: 75,
    reward: 160,
  },
  {
    level: 4,
    name: { id: 'Level 4 · Percik Surya Malam', en: 'Level 4 · Night Spark' },
    recipe: { moonleaf: 1, stardust: 2, nightdew: 0, ember: 2 },
    idealTempMin: 58,
    idealTempMax: 80,
    reward: 190,
  },
  {
    level: 5,
    name: { id: 'Level 5 · Embun Astral', en: 'Level 5 · Astral Dew' },
    recipe: { moonleaf: 2, stardust: 2, nightdew: 2, ember: 1 },
    idealTempMin: 60,
    idealTempMax: 80,
    reward: 220,
  },
  {
    level: 6,
    name: { id: 'Level 6 · Ramuan Kosmos Agung', en: 'Level 6 · Grand Cosmos Brew' },
    recipe: { moonleaf: 2, stardust: 3, nightdew: 2, ember: 2 },
    idealTempMin: 65,
    idealTempMax: 82,
    reward: 260,
  },
];

export function matchesPotionRecipe(
  pot: Record<IngredientId, number>,
  recipe: Record<IngredientId, number>
): boolean {
  return (
    pot.moonleaf === recipe.moonleaf &&
    pot.stardust === recipe.stardust &&
    pot.nightdew === recipe.nightdew &&
    pot.ember === recipe.ember
  );
}
