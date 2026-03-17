import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Medicineservice } from '../medicineservice';

@Component({
  selector: 'app-medicineedit',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './medicineedit.html'
})
export class Medicineedit {

  med: any = {};

  route = inject(ActivatedRoute);
  router = inject(Router);
  service = inject(Medicineservice);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getById(id).subscribe((res: any) => {
      this.med = res.medicine;
    });
  }

  update() {
    this.service.update(this.med).subscribe(() => {
      alert("Updated");
      this.router.navigate(['/medicinelist']);
    });
  }
}