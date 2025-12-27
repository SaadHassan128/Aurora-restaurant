import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecipeService } from '../../core/services/recipe.service';
import { BookmarkService } from '../../core/services/bookmark.service';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { RecipeDetail } from '../../core/models/recipe.model';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.scss']
})
export class RecipeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private recipeService = inject(RecipeService);
  private bookmarkService = inject(BookmarkService);
  private shoppingListService = inject(ShoppingListService);

  recipe = signal<RecipeDetail | null>(null);
  currentServings = signal(4);
  loading = signal(true);
  checkedIngredients = signal<Set<number>>(new Set());

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadRecipe(id);
  }

  loadRecipe(id: string): void {
    this.loading.set(true);
    this.recipeService.getRecipe(id).subscribe({
      next: (recipe) => {
        if (recipe) {
          this.recipe.set(recipe);
          this.currentServings.set(recipe.servings);
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  adjustServings(delta: number): void {
    const current = this.currentServings();
    const newValue = Math.max(1, current + delta);
    this.currentServings.set(newValue);
  }

  getAdjustedQuantity(originalQuantity: number | null): string {
    if (originalQuantity === null) return '';
    const recipe = this.recipe();
    if (!recipe) return '';

    const ratio = this.currentServings() / recipe.servings;
    const adjusted = originalQuantity * ratio;

    if (adjusted % 1 === 0) return adjusted.toString();
    return adjusted.toFixed(2);
  }

  toggleIngredient(index: number): void {
    const checked = this.checkedIngredients();
    if (checked.has(index)) {
      checked.delete(index);
    } else {
      checked.add(index);
    }
    this.checkedIngredients.set(new Set(checked));
  }

  toggleBookmark(): void {
    const recipe = this.recipe();
    if (!recipe) return;

    if (this.bookmarkService.isBookmarked(recipe.id)) {
      this.bookmarkService.removeBookmark(recipe.id);
    } else {
      this.bookmarkService.addBookmark(recipe);
    }
  }

  isBookmarked(): boolean {
    const recipe = this.recipe();
    return recipe ? this.bookmarkService.isBookmarked(recipe.id) : false;
  }

  addAllToShoppingList(): void {
    const recipe = this.recipe();
    if (!recipe) return;

    this.shoppingListService.addFromRecipe(recipe.ingredients, recipe.id);
    alert('All ingredients added to shopping list!');
  }

  printRecipe(): void {
    window.print();
  }

  shareRecipe(): void {
    if (navigator.share) {
      navigator.share({
        title: this.recipe()?.title,
        text: `Check out this recipe: ${this.recipe()?.title}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Recipe link copied to clipboard!');
    }
  }
}
