import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MealPlannerService } from '../../core/services/meal-planner.service';
import { RecipeService } from '../../core/services/recipe.service';
import { MealType, MealPlan } from '../../core/models/meal-plan.model';
import { RecipeSearchResult } from '../../core/models/recipe.model';

@Component({
  selector: 'app-meal-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div class="container-custom">
        <h1 class="text-4xl font-display font-bold mb-4">Meal Planner</h1>
        <p class="text-gray-600 dark:text-gray-400 mb-8">Plan your weekly meals - Click on any meal slot to add a recipe</p>

        <div class="grid grid-cols-1 lg:grid-cols-7 gap-4">
          @for (day of days; track day) {
            <div class="card p-4">
              <h3 class="font-bold mb-3">{{ day }}</h3>
              <div class="space-y-2 text-sm">
                <!-- Breakfast -->
                <div class="p-2 bg-orange-50 dark:bg-orange-900/20 rounded cursor-pointer hover:shadow-md transition-shadow"
                     (click)="openRecipeSelector(day, 'breakfast')">
                  <div class="font-semibold text-xs text-orange-600 dark:text-orange-400 mb-1">🌅 Breakfast</div>
                  @if (getMeal(day, 'breakfast'); as meal) {
                    <div class="text-gray-900 dark:text-gray-100 text-xs font-medium">{{ meal.recipeId }}</div>
                    <button (click)="removeMeal(day, 'breakfast'); $event.stopPropagation()"
                            class="text-red-500 text-xs mt-1 hover:underline">Remove</button>
                  } @else {
                    <div class="text-gray-500 text-xs">+ Add meal</div>
                  }
                </div>

                <!-- Lunch -->
                <div class="p-2 bg-green-50 dark:bg-green-900/20 rounded cursor-pointer hover:shadow-md transition-shadow"
                     (click)="openRecipeSelector(day, 'lunch')">
                  <div class="font-semibold text-xs text-green-600 dark:text-green-400 mb-1">☀️ Lunch</div>
                  @if (getMeal(day, 'lunch'); as meal) {
                    <div class="text-gray-900 dark:text-gray-100 text-xs font-medium">{{ meal.recipeId }}</div>
                    <button (click)="removeMeal(day, 'lunch'); $event.stopPropagation()"
                            class="text-red-500 text-xs mt-1 hover:underline">Remove</button>
                  } @else {
                    <div class="text-gray-500 text-xs">+ Add meal</div>
                  }
                </div>

                <!-- Dinner -->
                <div class="p-2 bg-blue-50 dark:bg-blue-900/20 rounded cursor-pointer hover:shadow-md transition-shadow"
                     (click)="openRecipeSelector(day, 'dinner')">
                  <div class="font-semibold text-xs text-blue-600 dark:text-blue-400 mb-1">🌙 Dinner</div>
                  @if (getMeal(day, 'dinner'); as meal) {
                    <div class="text-gray-900 dark:text-gray-100 text-xs font-medium">{{ meal.recipeId }}</div>
                    <button (click)="removeMeal(day, 'dinner'); $event.stopPropagation()"
                            class="text-red-500 text-xs mt-1 hover:underline">Remove</button>
                  } @else {
                    <div class="text-gray-500 text-xs">+ Add meal</div>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>

    <!-- Recipe Selection Modal -->
    @if (showRecipeModal()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" (click)="closeRecipeModal()">
        <div class="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden" (click)="$event.stopPropagation()">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-bold mb-2">Add Recipe for {{ selectedDay() }} {{ selectedMealType() }}</h2>
            <div class="flex gap-2">
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (keyup.enter)="searchRecipes()"
                placeholder="Search for recipes..."
                class="flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-700"
              >
              <button (click)="searchRecipes()" class="btn btn-primary">Search</button>
            </div>
          </div>

          <div class="p-6 overflow-y-auto max-h-[60vh]">
            @if (searchLoading()) {
              <div class="text-center py-8">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
                <p class="mt-2 text-gray-600 dark:text-gray-400">Searching recipes...</p>
              </div>
            } @else if (searchResults().length > 0) {
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @for (recipe of searchResults(); track recipe.id) {
                  <div class="card p-4 cursor-pointer hover:shadow-lg transition-shadow"
                       (click)="selectRecipe(recipe)">
                    <img [src]="recipe.image" [alt]="recipe.title"
                         class="w-full h-32 object-cover rounded mb-2"
                         (error)="onImageError($event)">
                    <h3 class="font-bold text-sm mb-1">{{ recipe.title }}</h3>
                    <p class="text-xs text-gray-600 dark:text-gray-400">{{ recipe.publisher }}</p>
                  </div>
                }
              </div>
            } @else {
              <div class="text-center py-8 text-gray-600 dark:text-gray-400">
                <p>Search for recipes to add to your meal plan</p>
              </div>
            }
          </div>

          <div class="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
            <button (click)="closeRecipeModal()" class="btn bg-gray-200 dark:bg-gray-700">Cancel</button>
          </div>
        </div>
      </div>
    }
  `
})
export class MealPlannerComponent {
  private mealPlannerService = inject(MealPlannerService);
  private recipeService = inject(RecipeService);

  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Modal state
  showRecipeModal = signal(false);
  selectedDay = signal('');
  selectedMealType = signal<MealType>('breakfast');

  // Search state
  searchQuery = '';
  searchResults = signal<RecipeSearchResult[]>([]);
  searchLoading = signal(false);

  // Placeholder image
  placeholderImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22600%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22800%22 height=%22600%22/%3E%3Cg%3E%3Cpath fill=%22%239ca3af%22 d=%22M400 200 L450 300 L350 300 Z%22/%3E%3Crect fill=%22%239ca3af%22 x=%22360%22 y=%22310%22 width=%2280%22 height=%2280%22 rx=%2210%22/%3E%3C/g%3E%3Ctext fill=%22%239ca3af%22 font-family=%22Arial%22 font-size=%2224%22 x=%2250%25%22 y=%2270%25%22 text-anchor=%22middle%22%3ERecipe Image%3C/text%3E%3C/svg%3E';

  getMeal(day: string, mealType: MealType): MealPlan | undefined {
    const date = this.mealPlannerService.getDateForDay(day);
    return this.mealPlannerService.getMeal(date, mealType);
  }

  openRecipeSelector(day: string, mealType: MealType): void {
    this.selectedDay.set(day);
    this.selectedMealType.set(mealType);
    this.showRecipeModal.set(true);
    this.searchResults.set([]);
    this.searchQuery = '';
  }

  closeRecipeModal(): void {
    this.showRecipeModal.set(false);
  }

  searchRecipes(): void {
    if (!this.searchQuery.trim()) return;

    this.searchLoading.set(true);
    this.recipeService.searchRecipes(this.searchQuery).subscribe({
      next: (recipes) => {
        this.searchResults.set(recipes);
        this.searchLoading.set(false);
      },
      error: () => {
        this.searchLoading.set(false);
      }
    });
  }

  selectRecipe(recipe: RecipeSearchResult): void {
    const date = this.mealPlannerService.getDateForDay(this.selectedDay());
    this.mealPlannerService.setMeal(
      date,
      this.selectedMealType(),
      recipe.title,  // Using title as recipeId for now
      recipe.title,
      recipe.image,
      4
    );
    this.closeRecipeModal();
  }

  removeMeal(day: string, mealType: MealType): void {
    const date = this.mealPlannerService.getDateForDay(day);
    this.mealPlannerService.removeMeal(date, mealType);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.placeholderImage;
  }
}
