import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {

  getUserToken(){
    // TODO recupear token do localstorage
    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoibm92b0BleGFtcGxlLmNvbSIsImlhdCI6MTc1OTQyMzA4NiwiZXhwIjoxNzU5NTA5NDg2fQ.pTJmOcQVvMxKeLYE0rd63iqW9xcFMEhTQmJVjKa--qk';
    // return 'abc';
    // return localStorage.getItem('USER_APP_TOKEN') ?? '';
  }

}
