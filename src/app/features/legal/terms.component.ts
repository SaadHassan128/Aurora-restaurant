import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div class="container-custom max-w-4xl">
        <!-- Header -->
        <div class="mb-10">
          <h1 class="text-5xl font-display font-bold mb-4">Terms of Service</h1>
          <p class="text-gray-600 dark:text-gray-400">
            Last updated: December 26, 2025
          </p>
        </div>

        <div class="card p-8 space-y-8">
          <!-- Introduction -->
          <section>
            <p class="text-lg text-gray-700 dark:text-gray-300">
              Welcome to Aurora Recipe! These Terms of Service ("Terms") govern your access to and use of our recipe discovery platform. By using Aurora Recipe, you agree to be bound by these Terms.
            </p>
          </section>

          <!-- Acceptance of Terms -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">1. Acceptance of Terms</h2>
            <p class="text-gray-700 dark:text-gray-300">
              By accessing or using Aurora Recipe, you agree to comply with and be bound by these Terms and our Privacy Policy. If you do not agree with these Terms, please do not use our service.
            </p>
          </section>

          <!-- Account Registration -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">2. Account Registration</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              To access certain features, you may need to create an account. You agree to:
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your information to keep it accurate</li>
              <li>Maintain the security of your password</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>
            <p class="mt-4 text-gray-700 dark:text-gray-300">
              You must be at least 13 years old to create an account.
            </p>
          </section>

          <!-- User Content -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">3. User-Generated Content</h2>

            <h3 class="text-xl font-semibold mb-3">Your Content</h3>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              You may submit recipes, reviews, comments, and other content ("User Content"). By submitting User Content, you:
            </p>
            <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700 dark:text-gray-300 ml-4">
              <li>Retain ownership of your content</li>
              <li>Grant Aurora Recipe a worldwide, non-exclusive license to use, display, and distribute your content</li>
              <li>Represent that you have all necessary rights to submit the content</li>
              <li>Agree not to submit copyrighted material without permission</li>
            </ul>

            <h3 class="text-xl font-semibold mb-3">Content Standards</h3>
            <p class="mb-4 text-gray-700 dark:text-gray-300">User Content must not:</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Contain harmful, offensive, or inappropriate material</li>
              <li>Include spam, advertising, or promotional content</li>
              <li>Contain viruses or malicious code</li>
              <li>Impersonate others or provide false information</li>
            </ul>
          </section>

          <!-- Prohibited Uses -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">4. Prohibited Uses</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">You agree not to:</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Use Aurora Recipe for any illegal purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt our service or servers</li>
              <li>Use automated systems (bots, scrapers) without permission</li>
              <li>Collect user information without consent</li>
              <li>Reproduce, duplicate, or copy any part of the service</li>
              <li>Sell, rent, or exploit our service for commercial purposes</li>
            </ul>
          </section>

          <!-- Intellectual Property -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">5. Intellectual Property Rights</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Aurora Recipe and its original content, features, and functionality are owned by Aurora Recipe and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Recipe data is provided through the Forkify API and is subject to their terms of service. Individual recipes may be owned by their respective creators.
            </p>
            <p class="text-gray-700 dark:text-gray-300">
              The Aurora Recipe name, logo, and all related marks are trademarks of Aurora Recipe.
            </p>
          </section>

          <!-- Third-Party Links -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">6. Third-Party Links and Services</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Aurora Recipe may contain links to third-party websites or services. We are not responsible for:
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>The content or accuracy of third-party sites</li>
              <li>Privacy practices of external services</li>
              <li>Any damages resulting from use of third-party services</li>
            </ul>
            <p class="mt-4 text-gray-700 dark:text-gray-300">
              Use of third-party services is at your own risk and subject to their terms.
            </p>
          </section>

          <!-- Disclaimer -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">7. Disclaimer of Warranties</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              Aurora Recipe is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, either express or implied, including but not limited to:
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>Accuracy, completeness, or reliability of content</li>
              <li>Availability or uninterrupted access</li>
              <li>Freedom from errors, viruses, or harmful components</li>
              <li>Suitability for any particular purpose</li>
            </ul>
            <p class="mt-4 text-gray-700 dark:text-gray-300">
              <strong>Dietary and Health Disclaimer:</strong> Recipe information is for general purposes only. Consult healthcare providers regarding dietary restrictions, allergies, or health conditions. We are not responsible for adverse reactions or health issues.
            </p>
          </section>

          <!-- Limitation of Liability -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">8. Limitation of Liability</h2>
            <p class="text-gray-700 dark:text-gray-300">
              To the maximum extent permitted by law, Aurora Recipe shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, resulting from:
            </p>
            <ul class="list-disc list-inside space-y-2 mt-4 text-gray-700 dark:text-gray-300 ml-4">
              <li>Your use or inability to use the service</li>
              <li>Unauthorized access to your data</li>
              <li>User content or conduct</li>
              <li>Any other matter relating to the service</li>
            </ul>
          </section>

          <!-- Indemnification -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">9. Indemnification</h2>
            <p class="text-gray-700 dark:text-gray-300">
              You agree to indemnify and hold harmless Aurora Recipe and its affiliates from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
            </p>
            <ul class="list-disc list-inside space-y-2 mt-4 text-gray-700 dark:text-gray-300 ml-4">
              <li>Your use of the service</li>
              <li>Your User Content</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any rights of another party</li>
            </ul>
          </section>

          <!-- Termination -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">10. Termination</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              We reserve the right to suspend or terminate your account and access to Aurora Recipe at our sole discretion, without notice, for:
            </p>
            <ul class="list-disc list-inside space-y-2 mb-4 text-gray-700 dark:text-gray-300 ml-4">
              <li>Violation of these Terms</li>
              <li>Fraudulent or illegal activity</li>
              <li>Requests by law enforcement</li>
              <li>Extended periods of inactivity</li>
            </ul>
            <p class="text-gray-700 dark:text-gray-300">
              You may terminate your account at any time through your profile settings or by contacting us.
            </p>
          </section>

          <!-- Governing Law -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">11. Governing Law</h2>
            <p class="text-gray-700 dark:text-gray-300">
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Aurora Recipe operates, without regard to its conflict of law provisions.
            </p>
          </section>

          <!-- Changes to Terms -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">12. Changes to Terms</h2>
            <p class="text-gray-700 dark:text-gray-300">
              We reserve the right to modify these Terms at any time. We will notify users of material changes by posting the updated Terms and updating the "Last updated" date. Your continued use of Aurora Recipe after changes constitutes acceptance of the modified Terms.
            </p>
          </section>

          <!-- Contact -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">13. Contact Information</h2>
            <p class="mb-4 text-gray-700 dark:text-gray-300">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <ul class="space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Email:</strong> legal&#64;aurorarecipe.com</li>
              <li><strong>Address:</strong> 123 Recipe Street, Culinary District, Food City, FC 12345</li>
            </ul>
            <div class="mt-6">
              <a routerLink="/contact" class="btn btn-primary">
                Contact Us
              </a>
            </div>
          </section>

          <!-- Severability -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">14. Severability</h2>
            <p class="text-gray-700 dark:text-gray-300">
              If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
            </p>
          </section>

          <!-- Entire Agreement -->
          <section>
            <h2 class="text-2xl font-bold mb-4 text-primary">15. Entire Agreement</h2>
            <p class="text-gray-700 dark:text-gray-300">
              These Terms, together with our Privacy Policy, constitute the entire agreement between you and Aurora Recipe regarding the use of our service and supersede any prior agreements.
            </p>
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
export class TermsComponent {}
