import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cooking-mode',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container-custom py-20">
      <h1 class="text-4xl font-display mb-4">Cooking Mode</h1>
      <p>Cooking mode coming soon...</p>
    </div>
  `
})
export class CookingModeComponent {}
