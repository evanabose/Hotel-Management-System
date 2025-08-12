import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { map, Observable, shareReplay } from 'rxjs';
import { NavigationItems } from '../constants/navigation-item.const';
import { ComponentBase } from '@shared/abstracts/component-base';
import { AppConfig } from '@core/configs';
import { EmployeesService } from '../../employees/employees.service';

@Component({
  selector: 'nggt-app-layout',
  templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.scss']
})
export class AppLayoutComponent extends ComponentBase{
  userRole:any;
  user:any;
  userName:any;
  userImage:any;
  isNewUser:any;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private authService: AuthService,
    private router: Router,
    private employeeService: EmployeesService,
    private route: ActivatedRoute
  ) {super();
      const userData = JSON.parse(localStorage.getItem(AppConfig.auth.token)||'');
      this.user = userData.email;
      console.log(this.user);
   }

  initVariables(){
    this.userRole = this.authService.getUserRole().role;
    console.log(this.userRole);
  }
  override subscribeEvents(): void {
    this.employeeService.getEmployeeByEmail(this.user).subscribe((res:any) => {
      this.userName = res[0].name;
      this.userImage = res[0].imageUrl;
      console.log(this.userName)
    })
  }

  override load(): void {
  }
  override unload(): void {
  }

  /* Public Properties */
  navigationItems = NavigationItems;
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  /* Public Methods */
  gotoProfile(): void {
    this.router.navigateByUrl('profile');
  }

  logout(): void {
    this.authService.logout();
  }
}
