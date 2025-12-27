import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../core/services/recipe.service';
import { RecipeSearchResult } from '../../core/models/recipe.model';
import { ScrollAnimationDirective } from '../../shared/directives/scroll-animation.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ScrollAnimationDirective
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private recipeService = inject(RecipeService);

  featuredRecipes = signal<RecipeSearchResult[]>([]);
  trendingRecipes = signal<RecipeSearchResult[]>([]);
  quickRecipes = signal<RecipeSearchResult[]>([]);
  loading = signal(true);

  // Fallback placeholder image
  placeholderImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22600%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22800%22 height=%22600%22/%3E%3Cg%3E%3Cpath fill=%22%239ca3af%22 d=%22M400 200 L450 300 L350 300 Z%22/%3E%3Crect fill=%22%239ca3af%22 x=%22360%22 y=%22310%22 width=%2280%22 height=%2280%22 rx=%2210%22/%3E%3C/g%3E%3Ctext fill=%22%239ca3af%22 font-family=%22Arial%22 font-size=%2224%22 x=%2250%25%22 y=%2270%25%22 text-anchor=%22middle%22%3ERecipe Image%3C/text%3E%3C/svg%3E';

  cuisines = [
    { id: 'pizza', name: 'Italian', icon: '🍕', search: 'pizza' },
    { id: 'taco', name: 'Mexican', icon: '🌮', search: 'taco' },
    { id: 'curry', name: 'Asian', icon: '🍛', search: 'curry' },
    { id: 'burger', name: 'American', icon: '🍔', search: 'burger' },
    { id: 'pasta', name: 'Mediterranean', icon: '🍝', search: 'pasta' },
    { id: 'cake', name: 'Desserts', icon: '🍰', search: 'cake' }
  ];

  // Handle image loading errors
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.placeholderImage;
  }

  ngOnInit(): void {
    this.loadFeaturedRecipes();
    this.loadTrendingRecipes();
    this.loadQuickRecipes();
  }

  private loadFeaturedRecipes(): void {
    this.recipeService.searchRecipes('pasta').subscribe(recipes => {
      this.featuredRecipes.set(recipes.slice(0, 1));
    });
  }

  private loadTrendingRecipes(): void {
    this.recipeService.searchRecipes('chicken').subscribe(recipes => {
      this.trendingRecipes.set(recipes.slice(0, 6));
      this.loading.set(false);
    });
  }

  private loadQuickRecipes(): void {
    this.recipeService.searchRecipes('salad').subscribe(recipes => {
      this.quickRecipes.set(recipes.slice(0, 4));
    });
  }
}
