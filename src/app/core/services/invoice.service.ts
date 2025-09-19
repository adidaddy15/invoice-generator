import { Injectable, signal } from '@angular/core';
import { computed } from '@angular/core';
import { InvoiceItem } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private readonly items = signal<InvoiceItem[]>([]);

  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.count * item.price, 0)
  );

  setItems(items: InvoiceItem[]): void {
    this.items.set(items);
  }

  getItems(): InvoiceItem[] {
    return this.items();
  }

  hasItems(): boolean {
    return this.items().length > 0;
  }
}
