import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { FormBase } from '@shared/contracts';
import { GuestsService } from '../../../guests/guests.service';
import { EmployeesService } from '../../employees.service';
import { AppConfig } from '@core/configs';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.scss']
})
export class AddEmployeeComponent extends ComponentBase implements FormBase{
  addEmployee!: FormGroup;
  employee: any;
  title = 'Add Employee';
  buttonText = 'ADD EMPLOYEE';
  editMode = false;
  id:number = 0;
  userRole: any;

  constructor(private router: Router, 
    private employeesService: EmployeesService, 
    private route: ActivatedRoute){
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
      console.log(this.id);
    });
    if(this.id){
      this.editMode = true;
      this.title = 'Update employee';
      this.buttonText = 'UPDATE EMPLOYEE';
      this.employeesService.get(this.id).subscribe((res: any) => {
        this.employee = [res[0]];
        this.addEmployee.patchValue(this.employee[0]);
        console.log(this.employee[0]);
      }, (error) => {
        console.log(error);
      });
    }
    this.userRole = JSON.parse(localStorage.getItem(AppConfig.auth.token) || '').role;
  }

  buildForm(): void {
    this.addEmployee = new FormGroup({
      id: new FormControl(0),
      name: new FormControl('',[Validators.required]),
      email: new FormControl('',[Validators.required,Validators.email]),
      phoneNo: new FormControl('',[Validators.required,Validators.pattern('^[0-9]*$'),Validators.minLength(10),Validators.maxLength(10)]),
      roleId: new FormControl('',[Validators.required]),
      imageUrl: new FormControl('',[Validators.required])
    });
  }

  onSubmit(){
    console.log(this.addEmployee.value);
    if(this.editMode){
      this.employeesService.put(this.addEmployee.value,this.id).subscribe((res)=> {
        this.employee = res;
        console.log(this.employee);
        alert('Employee has been updated successfully.')
        this.router.navigate(['/secure/employees']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
    else{
      this.employeesService.post(this.addEmployee.value).subscribe((res)=> {
        this.employee = res;
        console.log(this.employee);
        alert('Employee has been added successfully.')
        this.router.navigate(['/secure/employees']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
  }

  override subscribeEvents(): void {
    
  }

  override initVariables(): void {
    
  }

  override load(): void {
    this.buildForm();
  }
  override unload(): void {
  }

  bindForm(): void {
    
  }
  resetForm(): void {
    
  }

}
