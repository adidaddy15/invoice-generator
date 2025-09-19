import { Routes } from '@angular/router';
import { InvoiceForm } from './components/invoice-form/invoice-form';
import { Company } from './components/company/company';

export const routes: Routes = [
  { path: '', component: InvoiceForm },
  {
    path: 'company',
    component: Company,
  },
];
