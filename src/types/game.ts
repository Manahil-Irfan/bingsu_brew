export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export type IngredientCategory = 'base' | 'liquid' | 'topping';

export type IngredientId =
  | 'iced_cup'
  | 'mug'
  | 'glass_bowl'
  | 'fresh_milk'
  | 'oat_milk'
  | 'espresso'
  | 'matcha'
  | 'strawberry_puree'
  | 'shaved_ice'
  | 'ice_cubes'
  | 'dalgona_foam'
  | 'boba'
  | 'whipped_cream'
  | 'strawberries'
  | 'injeolmi'
  | 'red_bean'
  | 'mango_cubes';

export type SkillCheckKind = 'froth' | 'whisk' | 'shave';

export interface Ingredient {
  id: IngredientId;
  name: string;
  koreanLabel: string;
  category: IngredientCategory;
  color: string;
  accentColor: string;
  skillCheck?: SkillCheckKind;
}

export type RecipeId =
  | 'iced_americano'
  | 'dalgona_latte'
  | 'strawberry_milk'
  | 'iced_matcha'
  | 'brown_sugar_boba'
  | 'injeolmi_bingsu'
  | 'strawberry_bingsu'
  | 'mango_bingsu';

export interface Recipe {
  id: RecipeId;
  name: string;
  koreanName: string;
  description: string;
  price: number;
  unlockCost: number;
  starterUnlocked: boolean;
  steps: IngredientId[];
  accentColor: string;
  isHot?: boolean;
}

export type UpgradeId = 'espresso_machine' | 'ice_shaver' | 'vinyl_player';

export interface UpgradeItem {
  id: UpgradeId;
  name: string;
  description: string;
  effectLabel: string;
  cost: number;
  accentColor: string;
}

export type DecorId =
  | 'monstera_plant'
  | 'pastel_neon'
  | 'fairy_lights'
  | 'cat_plushie'
  | 'polaroid_wall';

export interface DecorItem {
  id: DecorId;
  name: string;
  description: string;
  cost: number;
  accentColor: string;
}

export type CustomerArchetype = 'student' | 'office' | 'influencer' | 'regular';

export interface CustomerAppearance {
  archetype: CustomerArchetype;
  label: string;
  name: string;
  skinTone: string;
  hairColor: string;
  outfitColor: string;
  accentColor: string;
  hairStyle: 'bob' | 'wavy' | 'parted' | 'beanie';
  hasGlasses?: boolean;
}

export interface CustomerOrder {
  instanceId: string;
  slotIndex: number;
  recipeId: RecipeId;
  appearance: CustomerAppearance;
  patience: number;
  maxPatience: number;
  status: 'waiting' | 'happy' | 'leaving';
  arrivedAt: number;
}

export interface FloatingPopup {
  id: string;
  text: string;
  subtext?: string;
  tone: 'success' | 'perfect' | 'penalty';
  xPercent: number;
  yPercent: number;
}

export interface ActiveSkillCheck {
  ingredientId: IngredientId;
  kind: SkillCheckKind;
  label: string;
  targetStart: number;
  targetEnd: number;
  startedAt: number;
  durationMs: number;
}

export interface DaySummaryStats {
  day: number;
  revenue: number;
  goal: number;
  tipsEarned: number;
  ordersServed: number;
  perfectPreps: number;
  missedCustomers: number;
  maxCombo: number;
  satisfactionRating: number;
}

export interface SavedProgress {
  coins: number;
  day: number;
  unlockedRecipes: RecipeId[];
  ownedUpgrades: UpgradeId[];
  ownedDecor: DecorId[];
  musicEnabled: boolean;
  totalOrdersServed: number;
}
