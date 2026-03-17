import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Medicineservice } from '../medicineservice';

@Component({
  selector: 'app-medicineadd',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './medicineadd.html'
})
export class Medicineadd {

  med = {
    medicineid: 0,
    medicinename: '',
    usage: '',
    stock: 0,
    price: 0
  };

  router = inject(Router);
  service = inject(Medicineservice);

  save() {
  this.service.add(this.med).subscribe(() => {
    alert("Saved");
    this.router.navigate(['/medicinelist']);
  });
}
}