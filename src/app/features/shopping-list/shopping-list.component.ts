import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { SHOPPING_CATEGORIES } from '../../core/models/shopping-list.model';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.scss']
})
export class ShoppingListComponent {
  private shoppingListService = inject(ShoppingListService);

  items = this.shoppingListService.items;
  categories = SHOPPING_CATEGORIES;
  newItem = signal('');
  newQuantity = signal(1);
  newUnit = signal('');
  selectedCategory = signal('all');

  get filteredItems() {
    const category = this.selectedCategory();
    if (category === 'all') {
      return this.items();
    }
    return this.items().filter(item => item.category === category);
  }

  get uncheckedCount() {
    return this.items().filter(item => !item.checked).length;
  }

  get checkedCount() {
    return this.items().filter(item => item.checked).length;
  }

  getItemsByCategory(categoryId: string) {
    return this.filteredItems.filter(item => item.category === categoryId);
  }

  addItem(): void {
    const name = this.newItem().trim();
    if (!name) return;

    this.shoppingListService.addItem(
      name,
      this.newQuantity(),
      this.newUnit()
    );

    // Reset form
    this.newItem.set('');
    this.newQuantity.set(1);
    this.newUnit.set('');
  }

  toggleItem(id: string): void {
    this.shoppingListService.toggleChecked(id);
  }

  removeItem(id: string): void {
    this.shoppingListService.removeItem(id);
  }

  updateQuantity(id: string, quantity: number): void {
    if (quantity > 0) {
      this.shoppingListService.updateQuantity(id, quantity);
    }
  }

  clearChecked(): void {
    if (this.checkedCount === 0) return;
    if (confirm(`Remove ${this.checkedCount} checked items?`)) {
      this.shoppingListService.clearCheckedItems();
    }
  }

  clearAll(): void {
    if (this.items().length === 0) return;
    if (confirm('Clear all items from shopping list?')) {
      this.shoppingListService.clearAllItems();
    }
  }

  combineDuplicates(): void {
    this.shoppingListService.combineDuplicates();
  }

  exportList(): void {
    this.shoppingListService.exportToExcel();
  }

  printList(): void {
    window.print();
  }
}
