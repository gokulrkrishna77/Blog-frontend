import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private url = `${environment.apiUrl}/posts`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get(this.url);
  }

  getById(id: number | string): Observable<any> {
    return this.http.get(`${this.url}/${id}`);
  }

  create(payload: any): Observable<any> {
    return this.http.post(this.url, payload);
  }

  update(id: number | string, payload: any): Observable<any> {
    return this.http.put(`${this.url}/${id}`, payload);
  }

  delete(id: number | string): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  // ✅ FIX: use backend /author/{authorId} endpoint
  getMyPosts(): Observable<any> {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return of([]); // not logged in or missing user info
    }

    const user = JSON.parse(userStr);
    if (!user?.id) {
      return of([]);
    }

    return this.http.get(`${this.url}/author/${user.id}`);
  }
}
