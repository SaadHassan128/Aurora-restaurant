import { Recipe } from './recipe.model';

export interface Bookmark {
  id: string;
  recipeId: string;
  recipe: Recipe;
  collection: string;
  addedAt: Date;
  notes?: string;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  cover?: string;
  recipeCount: number;
  createdAt: Date;
}

export const DEFAULT_COLLECTIONS = [
  { id: 'all', name: 'All Bookmarks', description: 'All your saved recipes' },
  { id: 'favorites', name: 'Favorites', description: 'Your favorite recipes' },
  { id: 'to-try', name: 'To Try', description: 'Recipes you want to try' },
  { id: 'family-favorites', name: 'Family Favorites', description: 'Family approved recipes' },
  { id: 'quick-easy', name: 'Quick & Easy', description: 'Fast and simple recipes' },
];
