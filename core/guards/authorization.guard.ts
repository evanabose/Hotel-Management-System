import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChild, Router, RouterStateSnapshot } from '@angular/router';
import { AppConfig } from '@core/configs';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthorizationGuard implements CanActivateChild {
  role:any;
  constructor(
    private router: Router
  ) { this.role = JSON.parse(localStorage.getItem(AppConfig.auth.token)||'').role}

  private checkGuard(route: ActivatedRouteSnapshot, state: RouterStateSnapshot)
    : Observable<boolean> {
    if (!this.isAuthorized(state)) {
      this.router.navigate(['no-access']);
      return of(false);
    } else {
      return of(true);
    }
  }

  private isAuthorized(state: RouterStateSnapshot): boolean {
    if((state.url.includes("employees") || 
    state.url.includes("employees/add-employee") || 
    state.url.includes("employees/employee-detail/:id") ||
    state.url.includes("employees/update-employee/:id")) && this.role === 'Clerk') {
      return false;
    }
    else if((state.url.includes("bookings/add-booking") ||
        state.url.includes("bookings/update-booking/:id") ||
        state.url.includes("guests/add-guest") ||
        state.url.includes("guests/update-guest/:id") ||
        state.url.includes("rooms/add-room") ||
        state.url.includes("employees/add-employee")) && this.role === 'Manager'){
      return false; 
    }
    else{
      return true;
    }
  }

  canActivateChild(activatedRouteSnapshot: ActivatedRouteSnapshot, state: RouterStateSnapshot)
    : Observable<boolean> {
    return this.checkGuard(activatedRouteSnapshot, state);
  }
}
