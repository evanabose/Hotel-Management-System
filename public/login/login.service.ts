import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private readonly landingScreen = '/dashboard';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login(data: any): void {
    this.authService.authenticate(data)
      .subscribe((res:any) => {
        console.log(res);
        if(data.password === 'dummy'){
          this.router.navigate(['/update-password']);
        }
        else{
          this.router.navigate(['/secure/dashboard']);
        }
      },error => {
        console.log('Error', error);
        alert('Invalid credentials!')
      });
  }
}
