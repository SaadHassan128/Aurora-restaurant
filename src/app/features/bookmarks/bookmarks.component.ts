import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookmarkService } from '../../core/services/bookmark.service';

@Component({
  selector: 'app-bookmarks',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div class="container-custom">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-display font-bold mb-2">My Bookmarks</h1>
          <p class="text-gray-600 dark:text-gray-400">
            {{ bookmarks().length }} saved recipes
          </p>
        </div>

        <!-- Bookmarks Grid -->
        @if (bookmarks().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            @for (bookmark of bookmarks(); track bookmark.id) {
              <div class="card group relative">
                <!-- Recipe Image -->
                <a [routerLink]="['/recipe', bookmark.recipeId]">
                  <div class="relative h-48 overflow-hidden">
                    <img
                      [src]="bookmark.recipe.image"
                      [alt]="bookmark.recipe.title"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                      (error)="onImageError($event)"
                    >
                  </div>
                </a>

                <!-- Remove Bookmark Button -->
                <button
                  (click)="removeBookmark(bookmark.recipeId)"
                  class="absolute top-3 right-3 p-2 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:scale-110 transition-transform z-10">
                  <svg class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </button>

                <!-- Recipe Info -->
                <a [routerLink]="['/recipe', bookmark.recipeId]" class="p-5 block">
                  <h3 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {{ bookmark.recipe.title }}
                  </h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    By {{ bookmark.recipe.publisher }}
                  </p>

                  <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div class="flex items-center gap-1">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
                      </svg>
                      <span>{{ bookmark.recipe.cookingTime || 30 }} min</span>
                    </div>
                    <div class="flex items-center gap-1">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                      </svg>
                      <span>{{ bookmark.recipe.servings || 4 }} servings</span>
                    </div>
                  </div>
                </a>
              </div>
            }
          </div>
        } @else {
          <!-- Empty State -->
          <div class="text-center py-20">
            <svg class="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
            <h3 class="text-2xl font-bold mb-2">No bookmarks yet</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              Start browsing recipes and save your favorites here
            </p>
            <a routerLink="/search" class="btn btn-primary">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Browse Recipes
            </a>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class BookmarksComponent {
  private bookmarkService = inject(BookmarkService);

  bookmarks = this.bookmarkService.bookmarks;

  // Fallback placeholder image
  placeholderImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22600%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22800%22 height=%22600%22/%3E%3Cg%3E%3Cpath fill=%22%239ca3af%22 d=%22M400 200 L450 300 L350 300 Z%22/%3E%3Crect fill=%22%239ca3af%22 x=%22360%22 y=%22310%22 width=%2280%22 height=%2280%22 rx=%2210%22/%3E%3C/g%3E%3Ctext fill=%22%239ca3af%22 font-family=%22Arial%22 font-size=%2224%22 x=%2250%25%22 y=%2270%25%22 text-anchor=%22middle%22%3ERecipe Image%3C/text%3E%3C/svg%3E';

  removeBookmark(recipeId: string): void {
    this.bookmarkService.removeBookmark(recipeId);
  }

  // Handle image loading errors
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.placeholderImage;
  }
}
