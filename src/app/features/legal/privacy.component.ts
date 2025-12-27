import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div class="container-custom max-w-4xl">
        <!-- Header -->
        <div class="mb-10">
          <h1 class="text-5xl font-display font-bold mb-4">Privacy Policy</h1>
          <p class="text-gray-600 dark:text-gray-400">
            Last updated: December 26, 2025
          </p>
        </div>

        <div class="card p-8 space-y-8">
          <!-- Introduction -->
          <section>
            <p class="text-lg text-gray-700 dark:text-gray-300">
              At Aurora Recipe, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our recipe discovery platform.
            </p>
          </section>

          <!-- Information We Collect -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">1. Information We Collect</h2>

            <h3 class="text-xl font-semibold mb-3">Personal Information</h3>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              When you register for an account, we may collect:
            </p>
            <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700 dark:text-gray-300 ml-4">
              <li>Name (first and last)</li>
              <li>Email address</li>
              <li>Profile picture (optional)</li>
              <li>Dietary preferences and restrictions</li>
              <li>Cooking skill level</li>
            </ul>

            <h3 class="text-xl font-semibold mb-3">Usage Data</h3>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              We automatically collect certain information when you use Aurora Recipe:
            </p>
            <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700 dark:text-gray-300 ml-4">
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>IP address</li>
              <li>Pages visited and time spent</li>
              <li>Recipes viewed, searched, and bookmarked</li>
              <li>Search queries</li>
            </ul>

            <h3 class="text-xl font-semibold mb-3">Cookies and Local Storage</h3>
            <p class="text-gray-700 dark:text-gray-300">
              We use browser local storage to save your preferences, bookmarks, shopping lists, and authentication status. This data is stored locally on your device and can be cleared at any time through your browser settings.
            </p>
          </section>

          <!-- How We Use Your Information -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">2. How We Use Your Information</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">We use the collected information to:</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Provide, operate, and maintain our service</li>
              <li>Improve and personalize your experience</li>
              <li>Understand how you use our platform</li>
              <li>Develop new features and functionality</li>
              <li>Communicate with you about updates and support</li>
              <li>Send you relevant recipe recommendations</li>
              <li>Detect and prevent fraud and abuse</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <!-- Data Storage and Security -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">3. Data Storage and Security</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Your data is stored using industry-standard security measures:
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Encrypted connections (HTTPS)</li>
              <li>Secure password hashing</li>
              <li>Regular security audits</li>
              <li>Limited access controls</li>
            </ul>
            <p class="mt-4 text-gray-700 dark:text-gray-300">
              While we implement reasonable security measures, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security of your data.
            </p>
          </section>

          <!-- Third-Party Services -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">4. Third-Party Services</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Aurora Recipe integrates with third-party services:
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li><strong>Forkify API:</strong> We use the Forkify API to provide recipe data. Please review their privacy policy for information on how they handle data.</li>
              <li><strong>Analytics Services:</strong> We may use analytics tools to understand user behavior and improve our service.</li>
              <li><strong>Social Login (Optional):</strong> If you choose to log in with Google or Facebook, we receive basic profile information as permitted by those services.</li>
            </ul>
          </section>

          <!-- Your Rights -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">5. Your Privacy Rights</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">You have the right to:</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Correction:</strong> Update or correct your information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data</li>
              <li><strong>Export:</strong> Download your bookmarks and recipes</li>
              <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications</li>
              <li><strong>Object:</strong> Object to processing of your data</li>
            </ul>
            <p class="mt-4 text-gray-700 dark:text-gray-300">
              To exercise these rights, please contact us at privacy&#64;aurorarecipe.com
            </p>
          </section>

          <!-- Children's Privacy -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">6. Children's Privacy</h2>
            <p class="text-gray-700 dark:text-gray-300">
              Aurora Recipe is not intended for children under 13 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>
          </section>

          <!-- Data Retention -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">7. Data Retention</h2>
            <p class="text-gray-700 dark:text-gray-300">
              We retain your personal information for as long as your account is active or as needed to provide you services. If you delete your account, we will delete your personal data within 30 days, except where we are required to retain it for legal purposes.
            </p>
          </section>

          <!-- International Users -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">8. International Data Transfers</h2>
            <p class="text-gray-700 dark:text-gray-300">
              Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.
            </p>
          </section>

          <!-- Changes to Policy -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">9. Changes to This Policy</h2>
            <p class="text-gray-700 dark:text-gray-300">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. Continued use of Aurora Recipe after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <!-- Contact -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">10. Contact Us</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <ul class="space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Email:</strong> privacy&#64;aurorarecipe.com</li>
              <li><strong>Address:</strong> 123 Recipe Street, Culinary District, Food City, FC 12345</li>
            </ul>
            <div class="mt-6">
              <a routerLink="/contact" class="btn btn-primary">
                Contact Us
              </a>
            </div>
          </section>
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
export class PrivacyComponent {}
