import { Component, inject } from '@angular/core';
import { InvoiceService } from '../../core/services/invoice.service';
import { FormArray, FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoice-form',
  templateUrl: './invoice-form.html',
  imports: [ReactiveFormsModule],
  standalone: true,
})
export class InvoiceForm {
  protected readonly invoiceService = inject(InvoiceService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly form: FormGroup;

  constructor() {
    const storedItems = this.invoiceService.getItems();

    this.form = this.fb.group({
      items: this.fb.array(storedItems.map((item) => this.createItemGroup(item))),
    });
  }

  protected get items(): FormArray {
    return this.form.get('items') as FormArray;
  }

  private createItemGroup(item?: any): FormGroup {
    return this.fb.group({
      name: [
        item?.name ?? '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(30)],
      ],
      count: [
        item?.count ?? '',
        [
          Validators.required,
          Validators.min(1),
          Validators.max(100),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      price: [
        item?.price ?? '',
        [
          Validators.required,
          Validators.min(1),
          Validators.max(1000000),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
    });
  }

  protected addItem(): void {
    this.items.push(this.createItemGroup());
  }

  protected removeItem(index: number): void {
    this.items.removeAt(index);
  }

  protected onSubmit(): void {
    const validItems = this.items.controls
      .filter((control) => control.valid)
      .map((control) => control.value);

    if (this.items.length === 0) {
      alert('Please add items');
      return;
    }

    if (!validItems.length) {
      this.form.markAllAsTouched();
      return;
    }

    this.invoiceService.setItems(validItems);
    this.router.navigate(['/company']);
  }
}
