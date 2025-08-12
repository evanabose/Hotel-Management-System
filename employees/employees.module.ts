import { NgModule } from "@angular/core";
import { SecureSharedModule } from "../secure-shared/secure-shared.module";
import { SharedModule } from "@shared/shared.module";
import { EmployeesRoutingModule } from "./employees.routing";
import { EmployeesListComponent } from './components/employees-list/employees-list.component';
import { EmployeeDetailComponent } from './components/employee-detail/employee-detail.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';

@NgModule({
    declarations: [
    EmployeesListComponent,
    EmployeeDetailComponent,
    AddEmployeeComponent
  ],
    imports: [
        SecureSharedModule,
        SharedModule,
        EmployeesRoutingModule
    ]
})

export class EmployeesModule{
    
}