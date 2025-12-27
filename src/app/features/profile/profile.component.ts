import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { BookmarkService } from '../../core/services/bookmark.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div class="container-custom max-w-4xl">
        <h1 class="text-4xl font-display font-bold mb-8">My Profile</h1>

        @if (currentUser()) {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="card p-6 text-center">
              <div class="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold mb-4">
                {{ currentUser()!.firstName.charAt(0) }}{{ currentUser()!.lastName.charAt(0) }}
              </div>
              <h2 class="text-xl font-bold mb-1">{{ currentUser()!.firstName }} {{ currentUser()!.lastName }}</h2>
              <p class="text-gray-600 dark:text-gray-400">{{ currentUser()!.email }}</p>
              <div class="mt-4 space-y-2">
                <div class="badge badge-secondary">{{ skillLevel() }}</div>
              </div>
            </div>

            <div class="lg:col-span-2 card p-6">
              <h3 class="text-2xl font-bold mb-6">Account Settings</h3>

              @if (successMessage()) {
                <div class="mb-4 p-4 bg-green-100 dark:bg-green-900/30 border border-green-400 text-green-700 dark:text-green-400 rounded-lg">
                  {{ successMessage() }}
                </div>
              }

              <form (ngSubmit)="updateProfile()" class="space-y-5">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold mb-2">First Name</label>
                    <input type="text" [(ngModel)]="firstName" name="firstName" required class="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
                  </div>
                  <div>
                    <label class="block text-sm font-semibold mb-2">Last Name</label>
                    <input type="text" [(ngModel)]="lastName" name="lastName" required class="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-semibold mb-2">Email</label>
                  <input type="email" [value]="currentUser()!.email" disabled class="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700">
                  <p class="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold mb-2">Skill Level</label>
                  <select [(ngModel)]="skillLevel" name="skillLevel" class="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800">
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <button type="submit" class="btn btn-primary w-full">Save Changes</button>
              </form>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div class="card p-6 text-center">
              <div class="text-4xl font-bold text-primary mb-2">{{ bookmarkService.bookmarks().length }}</div>
              <div class="text-gray-600 dark:text-gray-400">Saved Recipes</div>
            </div>
            <div class="card p-6 text-center">
              <div class="text-4xl font-bold text-secondary mb-2">0</div>
              <div class="text-gray-600 dark:text-gray-400">Recipes Created</div>
            </div>
            <div class="card p-6 text-center">
              <div class="text-4xl font-bold text-accent mb-2">0</div>
              <div class="text-gray-600 dark:text-gray-400">Meal Plans</div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [':host { display: block; }']
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  bookmarkService = inject(BookmarkService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;
  firstName = signal('');
  lastName = signal('');
  skillLevel = signal('Beginner');
  successMessage = signal('');

  ngOnInit() {
    if (this.currentUser()) {
      this.firstName.set(this.currentUser()!.firstName);
      this.lastName.set(this.currentUser()!.lastName);
      this.skillLevel.set(this.currentUser()!.preferences?.skillLevel || 'Beginner');
    }
  }

  updateProfile() {
    const currentPrefs = this.currentUser()!.preferences;
    this.authService.updateProfile({
      firstName: this.firstName(),
      lastName: this.lastName(),
      preferences: {
        theme: currentPrefs?.theme || 'light',
        dietary: currentPrefs?.dietary || [],
        allergies: currentPrefs?.allergies || [],
        skillLevel: this.skillLevel() as 'Beginner' | 'Intermediate' | 'Advanced',
        favoriteCuisines: currentPrefs?.favoriteCuisines || []
      }
    }).subscribe({
      next: () => {
        this.successMessage.set('Profile updated successfully!');
        setTimeout(() => this.successMessage.set(''), 3000);
      }
    });
  }
}
