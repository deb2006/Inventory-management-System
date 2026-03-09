import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product.interface';

@Pipe({
    name: 'lowStock',
    standalone: true
})
export class LowStockPipe implements PipeTransform {
    transform(products: Product[] | null): Product[] {
        if (!products) return [];
        return products.filter(product => product.quantity <= product.reorderLevel);
    }
}
