import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Contact } from '../models/contact.model';
import { Tiers } from '../../../../frontend-tiers/src/app/models/tiers.model';

const BASE_URL = 'http://localhost:8081/api/v1';
const CONTACT_URL = `${BASE_URL}/contacts`;
const TIERS_URL = `${BASE_URL}/tiers`;

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Contact[]> {
    return this.http.get<Contact[]>(CONTACT_URL).pipe(
      catchError((error) => {
        console.error('API Error Fetching Contacts:', error);
        return of([]);
      })
    );
  }

  getById(id: number): Observable<Contact> {
    return this.http.get<Contact>(`${CONTACT_URL}/${id}`);
  }

  getByTiers(tiersId: number): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${CONTACT_URL}/tiers/${tiersId}`);
  }

  create(contact: Contact): Observable<Contact> {
    return this.http.post<Contact>(CONTACT_URL, contact);
  }

  update(id: number, contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${CONTACT_URL}/${id}`, contact);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${CONTACT_URL}/${id}`);
  }

  // Helper to fetch tiers for the dropdown
  getTiers(): Observable<Tiers[]> {
    return this.http.get<Tiers[]>(TIERS_URL).pipe(
        catchError(() => of([]))
    );
  }
}
