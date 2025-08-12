import { Injectable } from "@angular/core";
import { CommunicationService } from "@core/services/communication.service";
import { UserAPI } from "@shared/constants/api-endpoints/user-api.const";

@Injectable({
    providedIn: 'root'
})

export class EmployeesService{
    constructor(private commService: CommunicationService){}
    
    get(id?:any, employeeName?:any, roleId?:any){
        return this.commService.get(UserAPI.getEmployees(id,employeeName,roleId),null,'Loading',true,false);
    }

    getEmployeeByEmail(email:any){
        return this.commService.get(UserAPI.getEmployeeByEmail(email),null,'Loading',true,false);
    }

    put(data:any, id:any){
        return this.commService.put(UserAPI.updateEmployee(id),data,null,null,true);
    }

    post(data:any){
        return this.commService.post(UserAPI.addEmployee(),data,null,null,true);
    }

    delete(id:any){
        return this.commService.delete(UserAPI.deleteEmployee(id),null,null,true);
    }
}