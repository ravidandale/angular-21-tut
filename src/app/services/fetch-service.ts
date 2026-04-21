import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { iUser } from '../interface/iUser';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
    providedIn: 'root',
})
export class FetchService {
    url = "http://localhost:3000/users";

    constructor(private http: HttpClient) {

    }

    fetchList(): Observable<iUser[]> {

        return this.http.get<iUser[]>(this.url);
    }

    postUser(user: iUser): Observable<iUser> {
        return this.http.post<iUser>(this.url, user);
    }

    deleteUser(id: string): Observable<iUser> {
        return this.http.delete<iUser>(this.url + "/" + id);

    }

    getSelectedUser(id:string):Observable<iUser>{
        return this.http.get<iUser>(this.url+"/"+id);
    }
    
    updateUser(user: iUser): Observable<iUser> {
  return this.http.put<iUser>(`${this.url}/${user.id}`, user);
}
}
