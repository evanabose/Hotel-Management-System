import { Component } from '@angular/core';
import { EmployeesService } from '../../employees.service';
import { Router } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-employees-list',
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.scss']
})
export class EmployeesListComponent extends ComponentBase {
  employees: any;
  // isDrop:boolean=false
  // dropSearch:any
  // tempRole:number=0
  filteredEmployees!: any;
  filteredSearch!: any;
  searchTitle!: any;
  filteredRole!: any;
  userRole: any;
  email: any;

  constructor(private employeesService: EmployeesService,
    private router: Router,
    private authService: AuthService) {
    super();
  }

  initVariables() {
    this.userRole = this.authService.getUserRole().role;
  }

  subscribeEvents() {
    this.employeesService.get().subscribe((res) => {
      this.employees = res;
      this.filteredEmployees = res;
      this.filteredRole = res;
      this.filteredSearch = res;
      console.log(this.employees);
    }, (error) => {
      console.error('Error', error);
    })
  }

  onClick(id: number) {
    this.router.navigate(['/secure/employees/employee-detail', id]);
  }

  onSearch() {
    if(this.searchTitle){
      var searchData = this.filteredRole.filter((x: any) => x.name.toLowerCase().includes(this.searchTitle.toLowerCase()));
      this.filteredSearch = searchData;
      this.filteredEmployees = this.filteredSearch;
      console.log('Filtered Search: ', this.filteredSearch);
    } 
    else {
        this.filteredEmployees = this.employees;
        this.filteredSearch = this.employees;
      }
  }

  filterByRole(roleId: any) {
    if (roleId && roleId !== '') {
      var roleData = this.filteredSearch.filter((x: any) => x.roleId === roleId);
      this.filteredRole = roleData;
      this.filteredEmployees = this.filteredRole;
      console.log('Filtered by role: ', this.filteredRole)
    }
    else {
      this.filteredEmployees = this.employees;
      this.filteredRole = this.employees;
    }
  }

  load() {
    return null;
  }
  unload() {
    return null;
  }

}

