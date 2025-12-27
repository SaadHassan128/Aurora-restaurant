import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'servingsCalculator',
  standalone: true
})
export class ServingsCalculatorPipe implements PipeTransform {
  transform(quantity: number | null, originalServings: number, newServings: number): string {
    if (quantity === null || originalServings === 0) return '';

    const ratio = newServings / originalServings;
    const newQuantity = quantity * ratio;

    // Format the number nicely
    if (newQuantity % 1 === 0) {
      return newQuantity.toString();
    }

    // Convert to fraction if appropriate
    if (newQuantity < 1) {
      const fraction = this.toFraction(newQuantity);
      return fraction || newQuantity.toFixed(2);
    }

    // Round to 2 decimal places
    return newQuantity.toFixed(2);
  }

  private toFraction(decimal: number): string | null {
    const fractions: { [key: number]: string } = {
      0.25: '1/4',
      0.33: '1/3',
      0.5: '1/2',
      0.66: '2/3',
      0.75: '3/4',
    };

    for (const [key, value] of Object.entries(fractions)) {
      if (Math.abs(decimal - parseFloat(key)) < 0.05) {
        return value;
      }
    }

    return null;
  }
}
