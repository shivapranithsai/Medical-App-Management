import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Medicineservice {

  api = "http://localhost:3000/api/v1";
  http = inject(HttpClient);

  getAll() {
    return this.http.get(`${this.api}/getallmedicines`);
  }

  add(data: any) {
    return this.http.post(`${this.api}/createmedicine`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/delmedicine/${id}`);
  }

  getById(id: number) {
    return this.http.get(`${this.api}/getmedicine/${id}`);
  }

  update(data: any) {
    return this.http.put(`${this.api}/updmedicine/${data.medicineid}`, data);
  }
}