import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Tiers } from '../models/tiers.model';

const API_URL = 'http://localhost:8081/api/v1/tiers';

@Injectable({
  providedIn: 'root'
})
export class TiersService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Tiers[]> {
    return this.http.get<Tiers[]>(API_URL).pipe(
      catchError((error) => {
        console.error('API Error Fetching Tiers:', error);
        return of([]);
      })
    );
  }

  getById(id: number): Observable<Tiers> {
    return this.http.get<Tiers>(`${API_URL}/${id}`);
  }

  create(tiers: Tiers): Observable<Tiers> {
    return this.http.post<Tiers>(API_URL, tiers);
  }

  update(id: number, tiers: Tiers): Observable<Tiers> {
    return this.http.put<Tiers>(`${API_URL}/${id}`, tiers);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }
}
