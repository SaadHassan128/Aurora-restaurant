import { Injectable, inject, signal } from '@angular/core';
import { Observable, of, map, catchError, tap, delay } from 'rxjs';
import { ApiService } from './api.service';
import { Recipe, RecipeResponse, RecipeSearchResult, RecipeDetail } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiService = inject(ApiService);

  // Signals for reactive state
  recipes = signal<RecipeSearchResult[]>([]);
  currentRecipe = signal<RecipeDetail | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  // Cache for search results
  private searchCache = new Map<string, { data: RecipeSearchResult[], timestamp: number }>();
  private readonly CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

  searchRecipes(query: string): Observable<RecipeSearchResult[]> {
    // Check cache first
    const cached = this.searchCache.get(query);
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      this.recipes.set(cached.data);
      return of(cached.data);
    }

    this.loading.set(true);
    this.error.set(null);

    return this.apiService.get<any>('/recipes', { search: query }).pipe(
      map(response => {
        // Transform API response to map image_url to image
        const recipes = (response.data.recipes || []).map((recipe: any) => ({
          id: recipe.id,
          title: recipe.title,
          publisher: recipe.publisher,
          image: recipe.image_url  // Map image_url from API to image
        }));
        return recipes;
      }),
      tap(recipes => {
        this.recipes.set(recipes);
        // Cache the results
        this.searchCache.set(query, { data: recipes, timestamp: Date.now() });
        this.loading.set(false);
      }),
      catchError(error => {
        this.error.set('Failed to search recipes. Please try again.');
        this.loading.set(false);
        return of([]);
      })
    );
  }

  getRecipe(id: string): Observable<RecipeDetail | null> {
    this.loading.set(true);
    this.error.set(null);

    return this.apiService.get<any>(`/recipes/${id}`).pipe(
      map(response => {
        if (response.data.recipe) {
          const apiRecipe = response.data.recipe;
          // Transform and map image_url to image
          const recipe: Recipe = {
            id: apiRecipe.id,
            title: apiRecipe.title,
            publisher: apiRecipe.publisher,
            sourceUrl: apiRecipe.source_url,
            image: apiRecipe.image_url,  // Map image_url to image
            servings: apiRecipe.servings,
            cookingTime: apiRecipe.cooking_time,
            ingredients: apiRecipe.ingredients || [],
            key: apiRecipe.key,
            bookmarked: false
          };

          // Enhance recipe with additional data
          const recipeDetail: RecipeDetail = {
            ...recipe,
            difficulty: this.calculateDifficulty(recipe),
            nutrition: this.generateNutrition(recipe),
            instructions: this.generateInstructions(recipe),
            mealType: this.determineMealType(recipe),
            cuisineType: this.determineCuisine(recipe),
            dietary: this.determineDietary(recipe),
            rating: this.generateRating(),
            reviews: [],
          };
          return recipeDetail;
        }
        return null;
      }),
      tap(recipe => {
        this.currentRecipe.set(recipe);
        this.loading.set(false);
      }),
      catchError(error => {
        this.error.set('Failed to load recipe. Please try again.');
        this.loading.set(false);
        return of(null);
      })
    );
  }

  // Helper methods to enhance recipe data
  private calculateDifficulty(recipe: Recipe): 'Easy' | 'Medium' | 'Hard' {
    const ingredientCount = recipe.ingredients.length;
    const cookingTime = recipe.cookingTime;

    if (ingredientCount <= 5 && cookingTime <= 30) return 'Easy';
    if (ingredientCount <= 10 && cookingTime <= 60) return 'Medium';
    return 'Hard';
  }

  private generateNutrition(recipe: Recipe) {
    // Simulate nutrition data based on ingredients
    const baseCalories = 200 + (recipe.ingredients.length * 50);
    return {
      calories: Math.round(baseCalories / recipe.servings),
      protein: Math.round(20 + Math.random() * 30),
      carbs: Math.round(30 + Math.random() * 40),
      fat: Math.round(10 + Math.random() * 20),
      fiber: Math.round(3 + Math.random() * 7),
    };
  }

  private generateInstructions(recipe: Recipe): string[] {
    // Generate basic instructions from ingredients
    const instructions: string[] = [];
    instructions.push('Preheat your oven or prepare your cooking area with all necessary equipment.');
    instructions.push('Gather and prepare all ingredients according to the ingredient list.');

    recipe.ingredients.forEach((ing, index) => {
      if (index % 2 === 0) {
        instructions.push(`Add ${ing.description} and mix well.`);
      }
    });

    instructions.push('Cook according to the recipe specifications until done.');
    instructions.push('Serve hot and enjoy your delicious meal!');

    return instructions;
  }

  private determineMealType(recipe: Recipe): string[] {
    const title = recipe.title.toLowerCase();
    const types: string[] = [];

    if (title.includes('breakfast') || title.includes('pancake') || title.includes('omelette')) {
      types.push('Breakfast');
    }
    if (title.includes('dessert') || title.includes('cake') || title.includes('cookie')) {
      types.push('Dessert');
    }
    if (title.includes('salad') || title.includes('sandwich')) {
      types.push('Lunch');
    }
    if (types.length === 0) {
      types.push('Dinner');
    }

    return types;
  }

  private determineCuisine(recipe: Recipe): string {
    const title = recipe.title.toLowerCase();
    const publisher = recipe.publisher.toLowerCase();

    if (title.includes('pizza') || title.includes('pasta')) return 'Italian';
    if (title.includes('taco') || title.includes('burrito')) return 'Mexican';
    if (title.includes('curry') || title.includes('stir fry')) return 'Asian';
    if (title.includes('burger') || title.includes('bbq')) return 'American';

    return 'International';
  }

  private determineDietary(recipe: Recipe): string[] {
    const dietary: string[] = [];
    const ingredients = recipe.ingredients.map(i => i.description.toLowerCase()).join(' ');

    if (!ingredients.includes('meat') && !ingredients.includes('chicken') && !ingredients.includes('beef')) {
      dietary.push('Vegetarian');
    }
    if (!ingredients.includes('dairy') && !ingredients.includes('cheese') && !ingredients.includes('milk')) {
      dietary.push('Dairy-Free');
    }
    if (!ingredients.includes('gluten') && !ingredients.includes('flour') && !ingredients.includes('bread')) {
      dietary.push('Gluten-Free');
    }

    return dietary;
  }

  private generateRating(): number {
    return Math.round((3.5 + Math.random() * 1.5) * 2) / 2; // Between 3.5 and 5, rounded to nearest 0.5
  }

  clearCache(): void {
    this.searchCache.clear();
  }
}
