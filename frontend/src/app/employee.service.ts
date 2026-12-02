import {Injectable, inject} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService{
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/employee';

  getAll(search: string):Observable<any>{
    let params = new HttpParams();

    if(search && search.trim()){
      params = params.set('search', search);
    }
    return this.http.get<any[]>(this.url, {params});
  }

  getById(id: number){
    return this.http.get<any>(`${this.url}/${id}`);
  }
  add(employee: any){
    return this.http.post(this.url, employee);
  }
  update(id: number, employee: any){
    return this.http.put(`${this.url}/${id}`, employee);
  }
  delete(id: number){
    return this.http.delete(`${this.url}/${id}`);
  }
}
