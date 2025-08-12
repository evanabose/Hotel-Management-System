import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { EmployeesListComponent } from "./components/employees-list/employees-list.component";
import { EmployeeDetailComponent } from "./components/employee-detail/employee-detail.component";
import { AddEmployeeComponent } from "./components/add-employee/add-employee.component";

const routes = [
    {
        path: '',
        component: EmployeesListComponent
    },
    {
        path: 'employee-detail/:id',
        component: EmployeeDetailComponent
    },
    {
        path: 'add-employee',
        component: AddEmployeeComponent
    },
    {
        path: 'update-employee/:id',
        component: AddEmployeeComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class EmployeesRoutingModule{}