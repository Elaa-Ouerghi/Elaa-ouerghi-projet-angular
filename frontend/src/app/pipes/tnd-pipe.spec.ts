import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tnd',
})
export class TndPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return '';
    const formatted = value.toLocaleString('fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${formatted} TND`;
  }
}