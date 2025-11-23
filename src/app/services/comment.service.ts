import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private url = `${environment.apiUrl}/comments`;

  constructor(private http: HttpClient) {}

  getByPost(postId: number | string): Observable<any> {
    return this.http.get(`${this.url}/post/${postId}`);
  }

  addToPost(postId: number | string, content: string): Observable<any> {
    return this.http.post(`${this.url}/post/${postId}`, { content });
  }
}
