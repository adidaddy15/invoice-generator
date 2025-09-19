import { Component, inject } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { CompanyService } from '../../core/services/company.service';
import { InvoiceService } from '../../core/services/invoice.service';

@Component({
  selector: 'app-company',
  templateUrl: './company.html',
  imports: [AsyncPipe, DecimalPipe],
  standalone: true,
})
export class Company {
  private readonly companyService = inject(CompanyService);
  protected readonly invoiceService = inject(InvoiceService);

  protected readonly company$ = this.companyService.getCompanyInfo();
  protected readonly items = this.invoiceService.getItems();
  protected readonly totalPrice = this.invoiceService.totalPrice;
}
