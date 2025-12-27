import { Recipe } from './recipe.model';

export interface MealPlan {
  id: string;
  date: Date;
  mealType: MealType;
  recipeId: string;
  recipe?: Recipe;
  servings?: number;
  notes?: string;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface WeeklyMealPlan {
  weekStart: Date;
  weekEnd: Date;
  meals: MealPlan[];
  nutritionSummary?: WeeklyNutrition;
}

export interface WeeklyNutrition {
  totalCalories: number;
  avgDailyCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export const MEAL_TYPES: { id: MealType; label: string; icon: string }[] = [
  { id: 'breakfast', label: 'Breakfast', icon: '🌅' },
  { id: 'lunch', label: 'Lunch', icon: '☀️' },
  { id: 'dinner', label: 'Dinner', icon: '🌙' },
  { id: 'snack', label: 'Snack', icon: '🍿' },
];
