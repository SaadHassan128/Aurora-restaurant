import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { RecipeService } from '../../core/services/recipe.service';
import { RecipeSearchResult } from '../../core/models/recipe.model';
import { BookmarkService } from '../../core/services/bookmark.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {
  private recipeService = inject(RecipeService);
  private bookmarkService = inject(BookmarkService);
  private route = inject(ActivatedRoute);

  searchQuery = signal('');
  recipes = signal<RecipeSearchResult[]>([]);
  loading = signal(false);
  selectedCuisine = signal('all');
  selectedTime = signal('all');
  sortBy = signal('relevance');

  cuisines = [
    { id: 'all', name: 'All Cuisines', query: '' },
    { id: 'italian', name: 'Italian', query: 'pizza' },
    { id: 'mexican', name: 'Mexican', query: 'taco' },
    { id: 'asian', name: 'Asian', query: 'curry' },
    { id: 'american', name: 'American', query: 'burger' },
    { id: 'desserts', name: 'Desserts', query: 'cake' }
  ];

  ngOnInit(): void {
    // Check for query parameter from URL
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
        this.performSearch();
      }
    });
  }

  performSearch(): void {
    const query = this.searchQuery();
    if (!query || query.trim() === '') {
      this.searchRecipes('pasta'); // Default search
      return;
    }
    this.searchRecipes(query);
  }

  searchRecipes(query: string): void {
    this.loading.set(true);
    this.recipeService.searchRecipes(query).subscribe({
      next: (results) => {
        this.recipes.set(results);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.recipes.set([]);
      }
    });
  }

  filterByCuisine(cuisineId: string): void {
    this.selectedCuisine.set(cuisineId);
    const cuisine = this.cuisines.find(c => c.id === cuisineId);
    if (cuisine && cuisine.query) {
      this.searchRecipes(cuisine.query);
    }
  }

  toggleBookmark(recipe: RecipeSearchResult, event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    if (this.bookmarkService.isBookmarked(recipe.id)) {
      this.bookmarkService.removeBookmark(recipe.id);
    } else {
      this.bookmarkService.addBookmark(recipe as any);
    }
  }

  isBookmarked(recipeId: string): boolean {
    return this.bookmarkService.isBookmarked(recipeId);
  }

  get filteredRecipes(): RecipeSearchResult[] {
    return this.recipes();
  }
}
