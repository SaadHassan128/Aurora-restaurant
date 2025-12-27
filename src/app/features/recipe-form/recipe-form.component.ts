import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div class="container-custom max-w-4xl">
        <h1 class="text-4xl font-display font-bold mb-8">Add Your Recipe</h1>

        <div class="card p-8">
          <form (ngSubmit)="submitRecipe()" class="space-y-6">
            <div>
              <label class="block text-sm font-semibold mb-2">Recipe Title *</label>
              <input type="text" [(ngModel)]="title" name="title" required placeholder="e.g., Grandma's Apple Pie" class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
            </div>

            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-semibold mb-2">Prep Time (min)</label>
                <input type="number" [(ngModel)]="prepTime" name="prepTime" min="0" class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
              </div>
              <div>
                <label class="block text-sm font-semibold mb-2">Cook Time (min)</label>
                <input type="number" [(ngModel)]="cookTime" name="cookTime" min="0" class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
              </div>
              <div>
                <label class="block text-sm font-semibold mb-2">Servings</label>
                <input type="number" [(ngModel)]="servings" name="servings" min="1" class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
              </div>
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Description</label>
              <textarea [(ngModel)]="description" name="description" rows="3" placeholder="Brief description of your recipe..." class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"></textarea>
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Ingredients *</label>
              <textarea [(ngModel)]="ingredients" name="ingredients" rows="8" required placeholder="Enter each ingredient on a new line:\n\n2 cups flour\n1 cup sugar\n3 eggs\n..." class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"></textarea>
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Instructions *</label>
              <textarea [(ngModel)]="instructions" name="instructions" rows="10" required placeholder="Enter each step on a new line:\n\n1. Preheat oven to 350°F\n2. Mix dry ingredients\n3. Add wet ingredients\n..." class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"></textarea>
            </div>

            <div class="flex gap-4">
              <button type="submit" class="btn btn-primary flex-1">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                Create Recipe
              </button>
              <button type="button" (click)="cancel()" class="btn btn-outline">Cancel</button>
            </div>
          </form>
        </div>

        <div class="mt-6 card p-6 bg-blue-50 dark:bg-blue-900/20">
          <h3 class="font-bold mb-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
            </svg>
            Feature Coming Soon
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Recipe submission and storage features are currently in development. Soon you'll be able to save your custom recipes and share them with the community!
          </p>
        </div>
      </div>
    </div>
  `
})
export class RecipeFormComponent {
  title = signal('');
  prepTime = signal(0);
  cookTime = signal(0);
  servings = signal(4);
  description = signal('');
  ingredients = signal('');
  instructions = signal('');

  constructor(private router: Router) {}

  submitRecipe() {
    alert('Recipe creation feature coming soon! Your recipe "' + this.title() + '" will be saved once this feature is fully implemented.');
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
