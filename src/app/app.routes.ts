import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Home - Aurora Recipe'
  },
  {
    path: 'search',
    loadComponent: () => import('./features/search/search.component').then(m => m.SearchComponent),
    title: 'Search Recipes - Aurora Recipe'
  },
  {
    path: 'recipe/:id',
    loadComponent: () => import('./features/recipe-detail/recipe-detail.component').then(m => m.RecipeDetailComponent),
    title: 'Recipe Detail - Aurora Recipe'
  },
  {
    path: 'bookmarks',
    loadComponent: () => import('./features/bookmarks/bookmarks.component').then(m => m.BookmarksComponent),
    title: 'My Bookmarks - Aurora Recipe'
  },
  {
    path: 'shopping-list',
    loadComponent: () => import('./features/shopping-list/shopping-list.component').then(m => m.ShoppingListComponent),
    title: 'Shopping List - Aurora Recipe'
  },
  {
    path: 'cooking-mode/:id',
    loadComponent: () => import('./features/cooking-mode/cooking-mode.component').then(m => m.CookingModeComponent),
    title: 'Cooking Mode - Aurora Recipe'
  },
  {
    path: 'meal-planner',
    loadComponent: () => import('./features/meal-planner/meal-planner.component').then(m => m.MealPlannerComponent),
    canActivate: [authGuard],
    title: 'Meal Planner - Aurora Recipe'
  },
  {
    path: 'recipe-form',
    loadComponent: () => import('./features/recipe-form/recipe-form.component').then(m => m.RecipeFormComponent),
    canActivate: [authGuard],
    title: 'Add Recipe - Aurora Recipe'
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard],
    title: 'My Profile - Aurora Recipe'
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
        canActivate: [guestGuard],
        title: 'Login - Aurora Recipe'
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
        canActivate: [guestGuard],
        title: 'Register - Aurora Recipe'
      }
    ]
  },
  {
    path: 'faq',
    loadComponent: () => import('./features/legal/faq.component').then(m => m.FaqComponent),
    title: 'FAQs - Aurora Recipe'
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/legal/contact.component').then(m => m.ContactComponent),
    title: 'Contact Us - Aurora Recipe'
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/legal/privacy.component').then(m => m.PrivacyComponent),
    title: 'Privacy Policy - Aurora Recipe'
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/legal/terms.component').then(m => m.TermsComponent),
    title: 'Terms of Service - Aurora Recipe'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
