import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Medicineservice } from '../medicineservice';

@Component({
  selector: 'app-medicinelist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './medicinelist.html',
  styleUrl: './medicinelist.css'
})
export class Medicinelist implements OnInit {

  medicines: any[] = [];
  service = inject(Medicineservice);
  cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    console.log("🔄 ngOnInit called - Starting to fetch medicines...");
    this.loadMedicines();
  }

  loadMedicines() {
    console.log("📡 Calling API: http://localhost:3000/api/v1/getallmedicines");
    
    this.service.getAll().subscribe({
      next: (res: any) => {
        console.log("✅ API Response received:", res);
        console.log("📦 Medicines array:", res.medicines);
        this.medicines = res.medicines || [];
        console.log("✔️ Data assigned. Total medicines:", this.medicines.length);
        this.cdr.detectChanges(); // Force change detection
        console.log("🔄 Change detection triggered");
      },
      error: (err: any) => {
        console.error("❌ ERROR:", err);
        console.error("Error message:", err.message);
        console.error("Error status:", err.status);
      },
      complete: () => {
        console.log("🏁 Request completed");
      }
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe({
      next: () => {
        console.log("✅ Medicine deleted");
        this.loadMedicines();
      },
      error: (err) => {
        console.error("❌ Error deleting:", err);
      }
    });
  }
}