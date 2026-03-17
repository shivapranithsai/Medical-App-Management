import { Routes } from '@angular/router';
import { Medicinelist } from './medicinelist/medicinelist';
import { Medicineadd } from './medicineadd/medicineadd';
import { Medicineedit } from './medicineedit/medicineedit';

export const routes: Routes = [
  { path: '', redirectTo: 'medicinelist', pathMatch: 'full' },
  { path: 'medicinelist', component: Medicinelist },
  { path: 'medicineadd', component: Medicineadd },
  { path: 'medicineedit/:id', component: Medicineedit }
];