export interface ShoppingItem {
  id: string;
  ingredient: string;
  quantity: number;
  unit: string;
  category: ShoppingCategory;
  checked: boolean;
  fromRecipe?: string;
  addedAt: Date;
}

export type ShoppingCategory =
  | 'produce'
  | 'meat-seafood'
  | 'dairy'
  | 'pantry'
  | 'spices'
  | 'other';

export interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingItem[];
  createdAt: Date;
  updatedAt: Date;
}

export const SHOPPING_CATEGORIES: { id: ShoppingCategory; label: string; icon: string }[] = [
  { id: 'produce', label: 'Produce', icon: '🥬' },
  { id: 'meat-seafood', label: 'Meat & Seafood', icon: '🥩' },
  { id: 'dairy', label: 'Dairy', icon: '🥛' },
  { id: 'pantry', label: 'Pantry Staples', icon: '🥫' },
  { id: 'spices', label: 'Spices & Seasonings', icon: '🧂' },
  { id: 'other', label: 'Other', icon: '📦' },
];
