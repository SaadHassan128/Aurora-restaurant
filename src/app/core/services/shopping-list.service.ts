import { Injectable, signal } from '@angular/core';
import { ShoppingItem, ShoppingCategory, SHOPPING_CATEGORIES } from '../models/shopping-list.model';
import { Ingredient } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class ShoppingListService {
  private readonly STORAGE_KEY = 'aurora_shopping_list';

  // Signals for reactive state
  items = signal<ShoppingItem[]>([]);

  constructor() {
    this.loadItems();
  }

  addItem(ingredient: string, quantity: number = 1, unit: string = '', recipeId?: string): void {
    const category = this.categorizeIngredient(ingredient);

    const item: ShoppingItem = {
      id: this.generateId(),
      ingredient,
      quantity,
      unit,
      category,
      checked: false,
      fromRecipe: recipeId,
      addedAt: new Date(),
    };

    const current = this.items();
    this.items.set([...current, item]);
    this.saveItems();
  }

  addFromRecipe(ingredients: Ingredient[], recipeId: string): void {
    ingredients.forEach(ing => {
      this.addItem(
        ing.description,
        ing.quantity || 1,
        ing.unit,
        recipeId
      );
    });
  }

  removeItem(itemId: string): void {
    const current = this.items();
    const filtered = current.filter(item => item.id !== itemId);
    this.items.set(filtered);
    this.saveItems();
  }

  toggleChecked(itemId: string): void {
    const current = this.items();
    const updated = current.map(item =>
      item.id === itemId ? { ...item, checked: !item.checked } : item
    );
    this.items.set(updated);
    this.saveItems();
  }

  updateQuantity(itemId: string, quantity: number): void {
    const current = this.items();
    const updated = current.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    );
    this.items.set(updated);
    this.saveItems();
  }

  clearCheckedItems(): void {
    const current = this.items();
    const filtered = current.filter(item => !item.checked);
    this.items.set(filtered);
    this.saveItems();
  }

  clearAllItems(): void {
    this.items.set([]);
    this.saveItems();
  }

  getItemsByCategory(category: ShoppingCategory): ShoppingItem[] {
    return this.items().filter(item => item.category === category);
  }

  combineDuplicates(): void {
    const current = this.items();
    const combined = new Map<string, ShoppingItem>();

    current.forEach(item => {
      const key = `${item.ingredient.toLowerCase()}_${item.unit}`;

      if (combined.has(key)) {
        const existing = combined.get(key)!;
        existing.quantity += item.quantity;
      } else {
        combined.set(key, { ...item });
      }
    });

    this.items.set(Array.from(combined.values()));
    this.saveItems();
  }

  exportList(): string {
    const items = this.items();
    let text = 'Shopping List\n\n';

    SHOPPING_CATEGORIES.forEach(cat => {
      const categoryItems = items.filter(item => item.category === cat.id);
      if (categoryItems.length > 0) {
        text += `\n${cat.label}:\n`;
        categoryItems.forEach(item => {
          text += `  ${item.checked ? '✓' : '☐'} ${item.quantity} ${item.unit} ${item.ingredient}\n`;
        });
      }
    });

    return text;
  }

  exportToExcel(): void {
    const items = this.items();

    // Create CSV content for Excel
    let csv = 'Category,Item,Quantity,Unit,Status\n';

    SHOPPING_CATEGORIES.forEach(cat => {
      const categoryItems = items.filter(item => item.category === cat.id);
      categoryItems.forEach(item => {
        const status = item.checked ? 'Checked' : 'Unchecked';
        csv += `"${cat.label}","${item.ingredient}",${item.quantity},"${item.unit}","${status}"\n`;
      });
    });

    // Add other items
    const otherItems = items.filter(item => item.category === 'other');
    otherItems.forEach(item => {
      const status = item.checked ? 'Checked' : 'Unchecked';
      csv += `"Other","${item.ingredient}",${item.quantity},"${item.unit}","${status}"\n`;
    });

    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'aurora-shopping-list.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  private categorizeIngredient(ingredient: string): ShoppingCategory {
    const lower = ingredient.toLowerCase();

    // Produce
    if (lower.match(/tomato|lettuce|onion|garlic|pepper|carrot|potato|vegetable|fruit|apple|banana/)) {
      return 'produce';
    }
    // Meat & Seafood
    if (lower.match(/chicken|beef|pork|fish|salmon|shrimp|meat/)) {
      return 'meat-seafood';
    }
    // Dairy
    if (lower.match(/milk|cheese|butter|cream|yogurt|dairy/)) {
      return 'dairy';
    }
    // Spices
    if (lower.match(/salt|pepper|cumin|paprika|oregano|basil|thyme|spice/)) {
      return 'spices';
    }
    // Pantry
    if (lower.match(/flour|sugar|rice|pasta|oil|vinegar|sauce|stock|broth/)) {
      return 'pantry';
    }

    return 'other';
  }

  private loadItems(): void {
    const json = localStorage.getItem(this.STORAGE_KEY);
    if (json) {
      try {
        const items = JSON.parse(json);
        this.items.set(items);
      } catch (error) {
        console.error('Failed to load shopping list', error);
      }
    }
  }

  private saveItems(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items()));
  }

  private generateId(): string {
    return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
