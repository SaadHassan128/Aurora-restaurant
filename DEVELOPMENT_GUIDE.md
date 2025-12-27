# 🚀 Development Guide - Aurora Recipe App

This guide will help you complete the remaining features of the Aurora Recipe application. All the **core services and infrastructure are already built** - you just need to create the UI components!

## 📊 Current Status

### ✅ Completed (Foundation Ready to Build On)
- Core infrastructure (services, models, guards, interceptors)
- Layout components (header, footer)
- Custom directives and pipes
- Tailwind CSS design system
- Homepage with hero section
- Theme switcher functionality
- All routing configured

### 🔄 Next Steps - Feature Pages to Build

The following features need UI implementation. The services are **already built and working** - you just need to create the templates and component logic!

---

## 1️⃣ Authentication Pages (High Priority)

### Login Page (`/auth/login`)
**Service Status**: ✅ AuthService ready
**Location**: `src/app/features/auth/login/`

**What to Build**:
```typescript
// login.component.ts
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

export class LoginComponent {
  loginForm: FormGroup;
  // Use authService.login(data)
  // Navigate to home on success
}
```

**Template Features**:
- Email input with validation
- Password input with show/hide toggle
- "Remember Me" checkbox
- Submit button with loading state
- Link to register page
- "Forgot Password" link
- Error message display
- Glass effect card design

**Generate Command**:
```bash
ng generate component features/auth/login --standalone
```

---

### Register Page (`/auth/register`)
**Service Status**: ✅ AuthService ready
**Location**: `src/app/features/auth/register/`

**What to Build**:
- Multi-step form (3 steps):
  1. Personal Info (first name, last name, email, phone)
  2. Password (password, confirm password with strength meter)
  3. Profile Picture (optional upload with preview)
- Use authService.register(data)
- Form validation with custom validators
- Password strength indicator
- Terms & conditions checkbox
- Success animation on completion

**Generate Command**:
```bash
ng generate component features/auth/register --standalone
```

---

## 2️⃣ Recipe Search Page (High Priority)

### Search Component (`/search`)
**Service Status**: ✅ RecipeService.searchRecipes() ready
**Location**: `src/app/features/search/`

**What to Build**:
```typescript
export class SearchComponent {
  recipes = signal<RecipeSearchResult[]>([]);

  searchRecipes(query: string) {
    this.recipeService.searchRecipes(query).subscribe(results => {
      this.recipes.set(results);
    });
  }
}
```

**Template Features**:
- Search input with debounce
- Filter sidebar:
  - Cuisine type (Italian, Mexican, Asian, etc.)
  - Dietary (Vegetarian, Vegan, Gluten-Free)
  - Cooking time slider
  - Difficulty level
  - Meal type
- Sort dropdown (Relevance, Time, Alphabetical)
- Grid/List view toggle
- Recipe cards grid (use same card design from homepage)
- Pagination or infinite scroll
- Loading skeletons
- Empty state when no results

**Generate Command**:
```bash
ng generate component features/search --standalone
```

---

## 3️⃣ Recipe Detail Page (High Priority)

### Recipe Detail Component (`/recipe/:id`)
**Service Status**: ✅ RecipeService.getRecipe(id) ready
**Location**: `src/app/features/recipe-detail/`

**What to Build**:
```typescript
export class RecipeDetailComponent implements OnInit {
  recipe = signal<RecipeDetail | null>(null);
  currentServings = signal(4);

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.recipeService.getRecipe(id).subscribe(recipe => {
      this.recipe.set(recipe);
      this.currentServings.set(recipe.servings);
    });
  }

  adjustServings(newServings: number) {
    this.currentServings.set(newServings);
    // Ingredients will auto-update using servingsCalculator pipe
  }

  toggleBookmark() {
    const recipe = this.recipe();
    if (this.bookmarkService.isBookmarked(recipe.id)) {
      this.bookmarkService.removeBookmark(recipe.id);
    } else {
      this.bookmarkService.addBookmark(recipe);
    }
  }
}
```

**Template Structure**:
```html
<!-- Hero Image Section -->
<div class="hero-image">
  <img [src]="recipe().image" />
  <div class="overlay-info">
    <h1>{{ recipe().title }}</h1>
    <div class="meta">Time, Servings, Difficulty</div>
  </div>
</div>

<!-- Action Bar (Sticky) -->
<div class="action-bar">
  <button (click)="toggleBookmark()">Bookmark</button>
  <button>Share</button>
  <button>Print</button>
  <button routerLink="/cooking-mode/{{ recipe().id }}">Start Cooking</button>
</div>

<!-- Ingredients Section -->
<section class="ingredients">
  <h2>Ingredients</h2>
  <div class="servings-adjuster">
    <button (click)="adjustServings(currentServings() - 1)">-</button>
    <span>{{ currentServings() }} servings</span>
    <button (click)="adjustServings(currentServings() + 1)">+</button>
  </div>
  <ul>
    @for (ing of recipe().ingredients; track ing) {
      <li>
        <input type="checkbox" />
        <span>
          {{ ing.quantity | servingsCalculator:recipe().servings:currentServings() }}
          {{ ing.unit }} {{ ing.description }}
        </span>
      </li>
    }
  </ul>
  <button (click)="addToShoppingList()">Add All to Shopping List</button>
</section>

<!-- Instructions Section -->
<section class="instructions">
  <h2>Instructions</h2>
  @for (step of recipe().instructions; track $index) {
    <div class="step">
      <span class="number">{{ $index + 1 }}</span>
      <p>{{ step }}</p>
    </div>
  }
</section>

<!-- Nutrition Info -->
<section class="nutrition">
  <!-- Display recipe().nutrition -->
</section>

<!-- Related Recipes -->
<section class="related">
  <!-- Recipe cards -->
</section>
```

**Generate Command**:
```bash
ng generate component features/recipe-detail --standalone
```

---

## 4️⃣ Bookmarks Page

### Bookmarks Component (`/bookmarks`)
**Service Status**: ✅ BookmarkService fully ready
**Location**: `src/app/features/bookmarks/`

**What to Build**:
```typescript
export class BookmarksComponent {
  bookmarks = this.bookmarkService.bookmarks;
  collections = this.bookmarkService.collections;
  selectedCollection = signal('all');

  get filteredBookmarks() {
    return this.bookmarkService.getBookmarksByCollection(
      this.selectedCollection()
    );
  }

  removeBookmark(recipeId: string) {
    this.bookmarkService.removeBookmark(recipeId);
  }
}
```

**Template Features**:
- Collection tabs/pills (All, Favorites, To Try, etc.)
- "Create New Collection" button
- Search within bookmarks
- Recipe cards grid
- Remove bookmark button on cards
- Empty state with CTA
- Export bookmarks button

**Generate Command**:
```bash
ng generate component features/bookmarks --standalone
```

---

## 5️⃣ Shopping List Page

### Shopping List Component (`/shopping-list`)
**Service Status**: ✅ ShoppingListService fully ready
**Location**: `src/app/features/shopping-list/`

**What to Build**:
```typescript
export class ShoppingListComponent {
  items = this.shoppingListService.items;

  addItem(ingredient: string, quantity: number, unit: string) {
    this.shoppingListService.addItem(ingredient, quantity, unit);
  }

  toggleItem(itemId: string) {
    this.shoppingListService.toggleChecked(itemId);
  }

  updateQuantity(itemId: string, quantity: number) {
    this.shoppingListService.updateQuantity(itemId, quantity);
  }

  clearChecked() {
    this.shoppingListService.clearCheckedItems();
  }

  exportList() {
    const text = this.shoppingListService.exportList();
    // Download or copy to clipboard
  }
}
```

**Template Features**:
- Categories (Produce, Meat, Dairy, etc.) - already defined in service
- Checkbox for each item
- Quantity +/- buttons
- Delete item button
- "Add Item" form (ingredient, quantity, unit)
- "Clear Checked Items" button
- "Clear All" button
- "Export List" button
- Empty state

**Generate Command**:
```bash
ng generate component features/shopping-list --standalone
```

---

## 6️⃣ Profile Page

### Profile Component (`/profile`)
**Service Status**: ✅ AuthService with updateProfile() ready
**Location**: `src/app/features/profile/`

**What to Build**:
- Display current user info
- Edit profile form
- Change password section
- Dietary preferences checkboxes
- Allergies input
- Cooking skill level selector
- Favorite cuisines multi-select
- Profile picture upload

**Generate Command**:
```bash
ng generate component features/profile --standalone
```

---

## 7️⃣ Advanced Features (Nice to Have)

### Cooking Mode (`/cooking-mode/:id`)
**What to Build**:
- Full-screen dark mode
- Large text for visibility
- Step-by-step navigation
- Previous/Next buttons
- Progress indicator
- Built-in timer for each step
- "Exit Cooking Mode" button

**Generate Command**:
```bash
ng generate component features/cooking-mode --standalone
```

---

### Meal Planner (`/meal-planner`)
**Service Status**: Need to create MealPlannerService (model already exists)
**What to Build**:
- Weekly calendar grid
- Drag-drop recipes to days
- Add meal to specific day/meal type
- Shopping list generation from week
- Nutrition summary for week

**Generate Command**:
```bash
ng generate component features/meal-planner --standalone
ng generate service core/services/meal-planner
```

---

### Recipe Form (`/recipe-form`)
**What to Build**:
- Multi-step form for custom recipes
- Title, description, cooking time inputs
- Cuisine/meal type selectors
- Dynamic ingredient inputs (add/remove)
- Dynamic instruction inputs
- Image upload
- Nutrition info (optional)
- Preview before submit

**Generate Command**:
```bash
ng generate component features/recipe-form --standalone
```

---

## 🎨 UI/UX Guidelines

### Design Consistency
Use these patterns from the homepage:

```html
<!-- Card Pattern -->
<div class="card overflow-hidden group">
  <div class="relative h-48 overflow-hidden">
    <img [appLazyLoad]="image" class="w-full h-full object-cover group-hover:scale-110 transition-transform" />
  </div>
  <div class="p-6">
    <h3 class="font-display font-semibold text-xl mb-2">Title</h3>
    <p class="text-gray-600 dark:text-gray-400">Description</p>
  </div>
</div>

<!-- Button Pattern -->
<button class="btn btn-primary">Action</button>
<button class="btn btn-secondary">Action</button>

<!-- Input Pattern -->
<input type="text" class="w-full px-4 py-3 rounded-lg" placeholder="..." />

<!-- Loading Skeleton -->
<div class="skeleton h-48"></div>

<!-- Scroll Animation -->
<div appScrollAnimation animationType="fade-in" [delay]="100">
  Content
</div>
```

### Color Usage
- Primary actions: `btn-primary` (warm-orange)
- Secondary actions: `btn-secondary` (fresh-green)
- Cards: `card` class
- Hover effects: Already built into card class

---

## 🧪 Testing as You Go

After creating each component, test:

1. **Navigation** - Can you navigate to the page?
2. **Data Loading** - Does data from the service display?
3. **User Actions** - Do buttons/forms work?
4. **Responsive** - Test mobile, tablet, desktop
5. **Dark Mode** - Toggle theme and verify colors
6. **Loading States** - Show skeletons while loading
7. **Empty States** - Show helpful messages when no data

---

## 📝 Quick Reference: Services Already Built

```typescript
// Recipe Service
recipeService.searchRecipes(query: string): Observable<RecipeSearchResult[]>
recipeService.getRecipe(id: string): Observable<RecipeDetail>
recipeService.recipes() // signal
recipeService.currentRecipe() // signal
recipeService.loading() // signal

// Auth Service
authService.login(data: LoginData): Observable<AuthResponse>
authService.register(data: RegisterData): Observable<AuthResponse>
authService.logout(): void
authService.updateProfile(updates: Partial<User>): Observable<User>
authService.currentUser() // signal
authService.isAuthenticated() // signal

// Bookmark Service
bookmarkService.addBookmark(recipe: Recipe, collectionId?: string): void
bookmarkService.removeBookmark(recipeId: string): void
bookmarkService.isBookmarked(recipeId: string): boolean
bookmarkService.getBookmarksByCollection(collectionId: string): Bookmark[]
bookmarkService.bookmarks() // signal
bookmarkService.collections() // signal

// Shopping List Service
shoppingListService.addItem(ingredient, quantity, unit, recipeId?): void
shoppingListService.addFromRecipe(ingredients: Ingredient[], recipeId): void
shoppingListService.removeItem(itemId: string): void
shoppingListService.toggleChecked(itemId: string): void
shoppingListService.updateQuantity(itemId: string, quantity: number): void
shoppingListService.clearCheckedItems(): void
shoppingListService.exportList(): string
shoppingListService.items() // signal

// Theme Service
themeService.toggleTheme(): void
themeService.setTheme(isDark: boolean): void
themeService.isDarkMode() // signal
```

---

## 🎯 Recommended Development Order

1. **Authentication** (Login + Register) - Get users in the system
2. **Recipe Search** - Core feature for discovering recipes
3. **Recipe Detail** - Essential for viewing recipes
4. **Bookmarks** - Let users save favorites
5. **Shopping List** - Practical feature users will love
6. **Profile** - User management
7. **Cooking Mode** - Advanced feature
8. **Meal Planner** - Power user feature
9. **Recipe Form** - User-generated content

---

## 💡 Pro Tips

1. **Copy patterns from homepage** - It has working examples of cards, animations, loading states
2. **Use signals** - All services use signals, update your components reactively
3. **Don't reinvent the wheel** - Pipes, directives, and styles are already built
4. **Test dark mode** - Toggle theme frequently while developing
5. **Mobile first** - Start with mobile layout, enhance for desktop
6. **Commit often** - Save your work after each feature

---

## 🆘 Need Help?

- Check `src/app/features/home/home.component.ts` for examples
- Review service files in `src/app/core/services/`
- Look at model files in `src/app/core/models/` for data structure
- Tailwind docs: https://tailwindcss.com/docs
- Angular docs: https://angular.dev

---

**Happy coding! You're building something amazing! 🚀**
