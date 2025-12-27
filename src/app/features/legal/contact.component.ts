import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div class="container-custom max-w-6xl">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-5xl font-display font-bold mb-4">Get in Touch</h1>
          <p class="text-xl text-gray-600 dark:text-gray-400">
            We'd love to hear from you! Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Contact Form -->
          <div class="lg:col-span-2">
            <div class="card p-8">
              <h2 class="text-2xl font-bold mb-6">Send us a Message</h2>

              @if (submitted()) {
                <div class="mb-6 p-6 bg-green-100 dark:bg-green-900/30 border-2 border-green-400 rounded-lg text-center">
                  <svg class="w-16 h-16 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <h3 class="text-xl font-bold text-green-700 dark:text-green-400 mb-2">Message Sent!</h3>
                  <p class="text-green-600 dark:text-green-300">
                    Thank you for contacting us. We'll get back to you within 24-48 hours.
                  </p>
                </div>
              } @else {
                <form (ngSubmit)="submitForm()" class="space-y-5">
                  <!-- Name -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label class="block text-sm font-semibold mb-2">First Name *</label>
                      <input
                        type="text"
                        [(ngModel)]="firstName"
                        name="firstName"
                        required
                        class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"
                      >
                    </div>
                    <div>
                      <label class="block text-sm font-semibold mb-2">Last Name *</label>
                      <input
                        type="text"
                        [(ngModel)]="lastName"
                        name="lastName"
                        required
                        class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"
                      >
                    </div>
                  </div>

                  <!-- Email -->
                  <div>
                    <label class="block text-sm font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      [(ngModel)]="email"
                      name="email"
                      required
                      class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"
                    >
                  </div>

                  <!-- Subject -->
                  <div>
                    <label class="block text-sm font-semibold mb-2">Subject *</label>
                    <select
                      [(ngModel)]="subject"
                      name="subject"
                      required
                      class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="bug">Report a Bug</option>
                      <option value="feature">Feature Request</option>
                      <option value="recipe">Recipe Submission</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <!-- Message -->
                  <div>
                    <label class="block text-sm font-semibold mb-2">Message *</label>
                    <textarea
                      [(ngModel)]="message"
                      name="message"
                      rows="6"
                      required
                      class="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:border-primary bg-white dark:bg-gray-800"
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>

                  <!-- Submit Button -->
                  <button type="submit" class="btn btn-primary w-full py-3 text-lg">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    Send Message
                  </button>
                </form>
              }
            </div>
          </div>

          <!-- Contact Info -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Email -->
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="font-bold mb-2">Email</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm mb-2">Send us an email anytime</p>
              <a href="mailto:support@aurorarecipe.com" class="text-primary hover:underline">
                support&#64;aurorarecipe.com
              </a>
            </div>

            <!-- Social Media -->
            <div class="card p-6">
              <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
              </div>
              <h3 class="font-bold mb-2">Social Media</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm mb-3">Follow us for updates</p>
              <div class="flex gap-3">
                <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
            </div>

            <!-- Office Info -->
            <div class="card p-6">
              <div class="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 class="font-bold mb-2">Office</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm">
                123 Recipe Street<br>
                Culinary District<br>
                Food City, FC 12345
              </p>
            </div>

            <!-- Response Time -->
            <div class="card p-6 bg-gradient-to-br from-primary/10 to-secondary/10">
              <h3 class="font-bold mb-2">Response Time</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                We typically respond to all inquiries within 24-48 hours during business days.
              </p>
            </div>
          </div>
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
export class ContactComponent {
  firstName = signal('');
  lastName = signal('');
  email = signal('');
  subject = signal('');
  message = signal('');
  submitted = signal(false);

  submitForm(): void {
    // Simulate form submission
    this.submitted.set(true);

    // Reset form after a delay
    setTimeout(() => {
      this.firstName.set('');
      this.lastName.set('');
      this.email.set('');
      this.subject.set('');
      this.message.set('');
      setTimeout(() => this.submitted.set(false), 3000);
    }, 3000);
  }
}
