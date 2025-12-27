import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cookingTime',
  standalone: true
})
export class CookingTimePipe implements PipeTransform {
  transform(minutes: number): string {
    if (!minutes || minutes === 0) return 'N/A';

    if (minutes < 60) {
      return `${minutes} min`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    }

    return `${hours}h ${remainingMinutes}min`;
  }
}
