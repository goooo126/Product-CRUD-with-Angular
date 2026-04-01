import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockStatusPipe',
})
export class StockStatusPipePipe implements PipeTransform {
  transform(priority: number): string {
    const map: Record<number, string> = {
      0: 'out-of-stock',
      1: 'last-item',
      2: 'card',
    };

    return map[priority];
  }
}
