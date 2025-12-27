import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ingredientParser',
  standalone: true
})
export class IngredientParserPipe implements PipeTransform {
  transform(description: string, quantity?: number | null, unit?: string): string {
    const parts: string[] = [];

    if (quantity !== null && quantity !== undefined && quantity > 0) {
      parts.push(this.formatQuantity(quantity));
    }

    if (unit && unit.trim() !== '') {
      parts.push(unit);
    }

    parts.push(description);

    return parts.join(' ');
  }

  private formatQuantity(quantity: number): string {
    if (quantity % 1 === 0) {
      return quantity.toString();
    }

    // Common fractions
    const fractions: { [key: number]: string } = {
      0.125: '1/8',
      0.25: '1/4',
      0.33: '1/3',
      0.5: '1/2',
      0.66: '2/3',
      0.75: '3/4',
    };

    for (const [key, value] of Object.entries(fractions)) {
      if (Math.abs(quantity - parseFloat(key)) < 0.05) {
        return value;
      }
    }

    return quantity.toFixed(2);
  }
}
