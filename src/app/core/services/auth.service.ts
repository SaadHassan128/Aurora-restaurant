import { Injectable, signal } from '@angular/core';
import { Observable, of, delay, tap, throwError } from 'rxjs';
import { User, RegisterData, LoginData, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Signals for reactive state
  currentUser = signal<User | null>(null);
  isAuthenticated = signal(false);
  loading = signal(false);

  private readonly STORAGE_KEY = 'aurora_user';
  private readonly TOKEN_KEY = 'aurora_token';

  constructor() {
    this.loadUserFromStorage();
  }

  register(data: RegisterData): Observable<AuthResponse> {
    this.loading.set(true);

    // Simulate API call
    return of({
      user: {
        id: this.generateId(),
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber,
        profilePicture: data.profilePicture ? URL.createObjectURL(data.profilePicture) : undefined,
        createdAt: new Date(),
        preferences: {
          theme: 'light' as 'light' | 'dark',
          dietary: [],
          allergies: [],
          skillLevel: 'Beginner' as 'Beginner' | 'Intermediate' | 'Advanced',
          favoriteCuisines: [],
        },
      },
      token: this.generateToken(),
      expiresIn: 3600000, // 1 hour
    } as AuthResponse).pipe(
      delay(1000), // Simulate network delay
      tap(response => {
        this.setCurrentUser(response.user, response.token);
        this.loading.set(false);
      })
    );
  }

  login(data: LoginData): Observable<AuthResponse> {
    this.loading.set(true);

    // Get stored user or return error
    const storedUser = this.getUserByEmail(data.email);

    if (!storedUser) {
      this.loading.set(false);
      return throwError(() => new Error('Invalid email or password'));
    }

    return of({
      user: storedUser,
      token: this.generateToken(),
      expiresIn: data.rememberMe ? 2592000000 : 3600000, // 30 days or 1 hour
    }).pipe(
      delay(1000),
      tap(response => {
        this.setCurrentUser(response.user, response.token);
        this.loading.set(false);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  updateProfile(updates: Partial<User>): Observable<User> {
    const current = this.currentUser();
    if (!current) {
      return throwError(() => new Error('No user logged in'));
    }

    const updated = { ...current, ...updates };

    return of(updated).pipe(
      delay(500),
      tap(user => {
        this.setCurrentUser(user, this.getToken() || '');
      })
    );
  }

  private setCurrentUser(user: User, token: string): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(this.TOKEN_KEY, token);
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem(this.STORAGE_KEY);
    const token = localStorage.getItem(this.TOKEN_KEY);

    if (userJson && token) {
      const user = JSON.parse(userJson);
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
    }
  }

  private getUserByEmail(email: string): User | null {
    const userJson = localStorage.getItem(this.STORAGE_KEY);
    if (!userJson) return null;

    const user = JSON.parse(userJson);
    return user.email === email ? user : null;
  }

  private getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private generateId(): string {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private generateToken(): string {
    return 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2, 16);
  }
}
