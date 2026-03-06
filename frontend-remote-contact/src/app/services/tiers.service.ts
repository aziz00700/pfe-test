import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tiers } from '../models/tiers.model';

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Injectable({
  providedIn: 'root',
})
export class TiersService {
  private readonly baseUrl = 'http://localhost:8080/api/v1/tiers';

  constructor(private http: HttpClient) {}

  getTiers(page: number, size: number): Observable<Page<Tiers>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http.get<Page<Tiers>>(this.baseUrl, { params });
  }

  getTiersById(id: string): Observable<Tiers> {
    return this.http.get<Tiers>(`${this.baseUrl}/${id}`);
  }

  createTiers(tiers: Tiers): Observable<Tiers> {
    return this.http.post<Tiers>(this.baseUrl, tiers);
  }

  updateTiers(id: string, tiers: Tiers): Observable<Tiers> {
    return this.http.put<Tiers>(`${this.baseUrl}/${id}`, tiers);
  }

  deleteTiers(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
