import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  headersWithToken: HttpHeaders | { [header: string]: string | string[]; } | undefined;

  constructor(private http: HttpClient) { }

  private getHeaders(contentType?: string): HttpHeaders {
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    if (contentType) {
      headers = headers.set('Content-Type', contentType);
    }
    return headers;
  }



  login(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'auth/login',
      data
    );
  }
  profile(): Observable<any> {
    return this.http.get(
      environment.apiUrl + "auth/profile",
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }

  updatePassword(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'auth/update-password',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  get_user_menu(): Observable<any> {
    return this.http.get(
      environment.apiUrl + "menu/menu",
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  // Master Methods
  getAllMedi(page: number, limit: number): Observable<any> {
    const params = {
      page: page.toString(),
      limit: limit.toString(),
    };

    return this.http.get<any>(environment.apiUrl + 'master/product', {
      headers: this.getHeaders(),
      params: params,
    });
  }
  MediSearch(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'master/product/search',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  addbill(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'bill/createBill',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  addClient(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'master/add-client',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  getAllClient(page: number, limit: number): Observable<any> {
    const params = {
      page: page.toString(),
      limit: limit.toString(),
    };

    return this.http.get<any>(environment.apiUrl + 'master/client', {
      headers: this.getHeaders(),
      params: params,
    });
  }
  searchClient(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'master/client/search',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  getAllNormalBill(page: number, limit: number): Observable<any> {
    const params = {
      page: page.toString(),
      limit: limit.toString(),
    };

    return this.http.get<any>(environment.apiUrl + 'bill/bill', {
      headers: this.getHeaders(),
      params: params,
    });
  }
  searchBill(data: any): Observable<any> {
    return this.http.post<any>(
      environment.apiUrl + 'bill/search',
      data,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
  getBillId(id: any): Observable<any> {
    return this.http.get<any>(
      environment.apiUrl + 'bill/bill/'+id,
      { headers: this.headersWithToken = this.getHeaders() }
    );
  }
}
