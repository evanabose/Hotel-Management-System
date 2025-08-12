/**
 * @author Vishnu Somanath
 * @version 1.0.0
 * @return {void}
 * @example
 */
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UserAPI } from '@shared/constants/api-endpoints/user-api.const';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AppConfig } from '../configs';
import { CommunicationService } from './communication.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private communicationService: CommunicationService,
    private router: Router
  ) { }

  authenticate(data:any): Observable<any> {
    return this.communicationService.post<any>(UserAPI.authenticateUser(),data,null,'Loading',false)
      .pipe(
        tap((response: any) => {
          if (response) {
            localStorage.setItem(AppConfig.auth.token, JSON.stringify(response));
          }
          else{
            alert('Invalid credentials.');
          }
        }));
  }

  isLoggedIn(): boolean {
    return true;
  }

  getUserRole(): any{
    return JSON.parse(localStorage.getItem(AppConfig.auth.token)!);
  }

  logout(): void {
    localStorage.removeItem(AppConfig.auth.token);
    this.router.navigate(['']);
  }
}
