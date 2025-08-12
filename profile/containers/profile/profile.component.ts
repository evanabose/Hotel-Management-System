import { Component, OnInit } from '@angular/core';
import { AppConfig } from '@core/configs';
import { AuthService } from '@core/services/auth.service';
import { ComponentBase } from '@shared/abstracts/component-base';
import { EmployeesService } from '../../../employees/employees.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent extends ComponentBase implements OnInit {
  userEmail:any;
  user:any;
  userRole:any;


  constructor(private employeeService: EmployeesService) {
    super();
    const userData = JSON.parse(localStorage.getItem(AppConfig.auth.token)||'');
    this.userEmail = userData.email;
    this.userRole = userData.role;
  }

  /* Public Methods */
  initVariables(): void { }

  subscribeEvents() {
    this.employeeService.getEmployeeByEmail(this.userEmail).subscribe((res:any) => {
      console.log(res[0]);
      this.user = [...res]
      // console.log(this.user);
      // this.user.email = this.userEmail;
      // this.user.phoneNo = res[0].phoneNo;
      // this.user.role = this.userRole;
      // this.user.imageUrl = res[0].imageUrl;
    })
   }

  load(): void { }

  unload(): void { }
}
