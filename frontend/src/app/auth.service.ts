import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, tap} from 'rxjs';

@Injectable({providedIn: 'root'})
export class AuthService{
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/auth/login';

  login(data: {username: string; password: string}):Observable<any>{
    return this.http.post<any>(this.url, data).pipe(
      tap(response => {
        console.log('Backend response:', response);
        localStorage.setItem('token', response.token);

      })
    );
  }

  logout(){
    localStorage.removeItem('token');
  }
  isLoggedIn(){
    return !!localStorage.getItem('token');
  }
}
