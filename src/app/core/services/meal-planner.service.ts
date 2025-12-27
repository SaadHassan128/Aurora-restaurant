import { Injectable, signal, computed } from '@angular/core';
import { MealPlan, MealType, WeeklyMealPlan } from '../models/meal-plan.model';

@Injectable({
  providedIn: 'root'
})
export class MealPlannerService {
  private readonly STORAGE_KEY = 'aurora_meal_plans';

  // Signal to store all meal plans
  private mealPlansSignal = signal<MealPlan[]>(this.loadMealPlans());

  // Public readonly signal
  mealPlans = this.mealPlansSignal.asReadonly();

  // Get current week's meal plan
  currentWeekPlan = computed(() => {
    const today = new Date();
    const weekStart = this.getWeekStart(today);
    const weekEnd = this.getWeekEnd(weekStart);

    const meals = this.mealPlansSignal().filter(meal => {
      const mealDate = new Date(meal.date);
      return mealDate >= weekStart && mealDate <= weekEnd;
    });

    return {
      weekStart,
      weekEnd,
      meals
    };
  });

  constructor() {}

  // Get meals for a specific day and meal type
  getMeal(date: Date, mealType: MealType): MealPlan | undefined {
    return this.mealPlansSignal().find(meal => {
      const mealDate = new Date(meal.date);
      return this.isSameDay(mealDate, date) && meal.mealType === mealType;
    });
  }

  // Get all meals for a specific day
  getDayMeals(date: Date): MealPlan[] {
    return this.mealPlansSignal().filter(meal => {
      const mealDate = new Date(meal.date);
      return this.isSameDay(mealDate, date);
    });
  }

  // Add or update a meal
  setMeal(date: Date, mealType: MealType, recipeId: string, recipeName: string, recipeImage: string, servings: number = 4, notes?: string): void {
    const existingMealIndex = this.mealPlansSignal().findIndex(meal => {
      const mealDate = new Date(meal.date);
      return this.isSameDay(mealDate, date) && meal.mealType === mealType;
    });

    const mealPlan: MealPlan = {
      id: existingMealIndex >= 0 ? this.mealPlansSignal()[existingMealIndex].id : this.generateId(),
      date: date,
      mealType,
      recipeId,
      servings,
      notes
    };

    const updatedPlans = [...this.mealPlansSignal()];
    if (existingMealIndex >= 0) {
      updatedPlans[existingMealIndex] = mealPlan;
    } else {
      updatedPlans.push(mealPlan);
    }

    this.mealPlansSignal.set(updatedPlans);
    this.saveMealPlans();
  }

  // Remove a meal
  removeMeal(date: Date, mealType: MealType): void {
    const updatedPlans = this.mealPlansSignal().filter(meal => {
      const mealDate = new Date(meal.date);
      return !(this.isSameDay(mealDate, date) && meal.mealType === mealType);
    });

    this.mealPlansSignal.set(updatedPlans);
    this.saveMealPlans();
  }

  // Clear all meal plans
  clearAllMeals(): void {
    this.mealPlansSignal.set([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  // Helper methods
  private loadMealPlans(): MealPlan[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const plans = JSON.parse(stored);
        // Convert date strings back to Date objects
        return plans.map((plan: any) => ({
          ...plan,
          date: new Date(plan.date)
        }));
      }
    } catch (error) {
      console.error('Error loading meal plans:', error);
    }
    return [];
  }

  private saveMealPlans(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.mealPlansSignal()));
    } catch (error) {
      console.error('Error saving meal plans:', error);
    }
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  }

  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    return new Date(d.setDate(diff));
  }

  private getWeekEnd(weekStart: Date): Date {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + 6);
    return d;
  }

  // Get date for a specific day of the week
  getDateForDay(dayName: string): Date {
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const dayIndex = daysOfWeek.indexOf(dayName);

    if (dayIndex === -1) return new Date();

    const weekStart = this.getWeekStart(new Date());
    const date = new Date(weekStart);
    date.setDate(date.getDate() + dayIndex);
    return date;
  }
}
