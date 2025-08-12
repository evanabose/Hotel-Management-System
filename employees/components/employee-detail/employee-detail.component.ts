import { Component} from '@angular/core';
import { EmployeesService } from '../../employees.service';
import { ComponentBase } from '@shared/abstracts/component-base';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss']
})
export class EmployeeDetailComponent extends ComponentBase{
  id!:number;
  employeeId!:number;
  employee:any;
  userRole:any;

  constructor(private route: ActivatedRoute, 
    private employeesService: EmployeesService, 
    private router:Router, 
    private authService: AuthService) {
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
    });
    this.employeesService.get(this.id).subscribe((res: any) => {
      this.employee = [...res];
      console.log(this.employee);
    }, (error) => {
      console.log(error);
    });
   }

   onStartDelete(id:any){
    this.employeeId = id;
   }

   onDeleteGuest(){
    this.employeesService.delete(this.employeeId).subscribe((res: any) => {
      alert('Employee has been deleted successfully.')
    this.router.navigate(['/secure/employees']);
    }, (error) => {
    console.log(error);
    });
   }
 
  override subscribeEvents(): void {
  }

  override initVariables(): void {
    this.userRole = this.authService.getUserRole().role;
  }

  override load(): void {
    
  }
  override unload(): void {
    
  }
}
