import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div class="container-custom max-w-4xl">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-5xl font-display font-bold mb-4">Frequently Asked Questions</h1>
          <p class="text-xl text-gray-600 dark:text-gray-400">
            Everything you need to know about Aurora Recipe
          </p>
        </div>

        <!-- FAQs by Category -->
        @for (category of categories; track category) {
          <div class="mb-10">
            <h2 class="text-2xl font-bold mb-6 text-primary">{{ category }}</h2>
            <div class="space-y-4">
              @for (faq of getFAQsByCategory(category); track faq.question) {
                <div class="card p-6">
                  <h3 class="text-lg font-bold mb-3 flex items-start gap-3">
                    <svg class="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    {{ faq.question }}
                  </h3>
                  <p class="text-gray-600 dark:text-gray-400 ml-9">{{ faq.answer }}</p>
                </div>
              }
            </div>
          </div>
        }

        <!-- Still have questions? -->
        <div class="card p-8 text-center mt-12 bg-gradient-to-br from-primary/10 to-secondary/10">
          <h3 class="text-2xl font-bold mb-4">Still have questions?</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            Can't find the answer you're looking for? Please contact our support team.
          </p>
          <a routerLink="/contact" class="btn btn-primary inline-flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Contact Us
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FaqComponent {
  faqs: FAQ[] = [
    // General Questions
    {
      category: 'General',
      question: 'What is Aurora Recipe?',
      answer: 'Aurora Recipe is a modern recipe discovery and cooking application that helps you find, save, and organize your favorite recipes. We provide access to thousands of recipes from around the world with smart features like meal planning, shopping lists, and cooking mode.'
    },
    {
      category: 'General',
      question: 'Is Aurora Recipe free to use?',
      answer: 'Yes! Aurora Recipe is completely free to use. You can search recipes, save bookmarks, create shopping lists, and use all our core features without any subscription or payment.'
    },
    {
      category: 'General',
      question: 'Do I need to create an account?',
      answer: 'You can browse and search recipes without an account. However, creating a free account allows you to save bookmarks, create collections, plan meals, and sync your data across devices.'
    },

    // Recipes
    {
      category: 'Recipes',
      question: 'How many recipes are available?',
      answer: 'We provide access to thousands of recipes through our integration with the Forkify API. Our database is constantly growing with recipes from various cuisines including Italian, Mexican, Asian, and more.'
    },
    {
      category: 'Recipes',
      question: 'Can I adjust serving sizes?',
      answer: 'Yes! On each recipe detail page, you can easily adjust the number of servings. All ingredient quantities will automatically recalculate to match your desired serving size.'
    },
    {
      category: 'Recipes',
      question: 'Can I add my own recipes?',
      answer: 'Yes! Registered users can create and save their own custom recipes. Go to "Add Recipe" in the main menu to start creating your personal recipe collection.'
    },
    {
      category: 'Recipes',
      question: 'How do I search for recipes?',
      answer: 'Use the search bar on the homepage or search page. You can search by recipe name, ingredient, or cuisine type. Use our filters to narrow down results by cooking time, difficulty, or dietary preferences.'
    },

    // Features
    {
      category: 'Features',
      question: 'What is Cooking Mode?',
      answer: 'Cooking Mode is a hands-free, step-by-step guide that walks you through the recipe with large text, timers, and easy navigation. Perfect for following along while you cook!'
    },
    {
      category: 'Features',
      question: 'How does the shopping list work?',
      answer: 'You can add ingredients from any recipe directly to your shopping list with one click. The list is organized by category (produce, dairy, meat, etc.) and syncs automatically. You can also add custom items manually.'
    },
    {
      category: 'Features',
      question: 'Can I organize recipes into collections?',
      answer: 'Yes! You can create multiple collections to organize your bookmarked recipes. For example, "Quick Weeknight Dinners" or "Holiday Favorites". Each recipe can be saved to multiple collections.'
    },
    {
      category: 'Features',
      question: 'What is Meal Planner?',
      answer: 'Meal Planner helps you organize your weekly meals. Drag and drop recipes onto your calendar, and automatically generate a shopping list for the entire week. It\'s a great way to stay organized and reduce food waste.'
    },

    // Account & Data
    {
      category: 'Account & Data',
      question: 'Is my data saved?',
      answer: 'Yes! All your bookmarks, collections, shopping lists, and preferences are saved locally in your browser. If you create an account, your data is also stored securely and synced across your devices.'
    },
    {
      category: 'Account & Data',
      question: 'Can I export my recipes or shopping list?',
      answer: 'Yes! You can export your shopping list as a text file. Recipe collections can be exported as well. Look for the export button on the respective pages.'
    },
    {
      category: 'Account & Data',
      question: 'How do I delete my account?',
      answer: 'You can delete your account from the Profile settings page. Please note that this action is permanent and will remove all your saved data including bookmarks and custom recipes.'
    },

    // Technical
    {
      category: 'Technical',
      question: 'Which browsers are supported?',
      answer: 'Aurora Recipe works best on modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version of your browser for the best experience.'
    },
    {
      category: 'Technical',
      question: 'Is there a mobile app?',
      answer: 'Currently, Aurora Recipe is a web application optimized for all devices. You can access it from any mobile browser and add it to your home screen for an app-like experience. Native mobile apps are planned for the future!'
    },
    {
      category: 'Technical',
      question: 'Does Aurora Recipe work offline?',
      answer: 'Some features like viewing saved recipes work offline once they\'ve been loaded. However, searching for new recipes and syncing data requires an internet connection.'
    }
  ];

  get categories(): string[] {
    return [...new Set(this.faqs.map(faq => faq.category))];
  }

  getFAQsByCategory(category: string): FAQ[] {
    return this.faqs.filter(faq => faq.category === category);
  }
}
