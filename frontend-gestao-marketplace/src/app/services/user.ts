import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAuthSuccessRespnse } from '../interfaces/auth-success-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(
    private _http: HttpClient,
  ) { }

  validateUser():Observable<IAuthSuccessRespnse>{
    return this._http.get<IAuthSuccessRespnse>('http://localhost:3000/api/protected');
  }
}
