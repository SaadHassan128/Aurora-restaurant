export interface Recipe {
  id: string;
  title: string;
  publisher: string;
  sourceUrl: string;
  image: string;
  servings: number;
  cookingTime: number;
  ingredients: Ingredient[];
  key?: string;
  bookmarked?: boolean;
}

export interface Ingredient {
  quantity: number | null;
  unit: string;
  description: string;
}

export interface RecipeSearchResult {
  id: string;
  title: string;
  publisher: string;
  image: string;
}

export interface RecipeResponse {
  status: string;
  results?: number;
  data: {
    recipes?: RecipeSearchResult[];
    recipe?: Recipe;
  };
}

export interface RecipeDetail extends Recipe {
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  mealType?: string[];
  cuisineType?: string;
  dietary?: string[];
  nutrition?: NutritionInfo;
  rating?: number;
  reviews?: Review[];
  instructions?: string[];
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: Date;
  helpful: number;
}
