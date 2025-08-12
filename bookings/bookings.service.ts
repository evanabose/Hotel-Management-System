import { Injectable } from "@angular/core";
import { CommunicationService } from "@core/services/communication.service";
import { UserAPI } from "@shared/constants/api-endpoints/user-api.const";

@Injectable({
    providedIn: 'root'
})

export class BookingsService{
    constructor(private commService: CommunicationService){}
    
    get(id?:any, statusId?:any){
        return this.commService.get(UserAPI.getBookings(id,statusId),null,'Loading',true,false);
    }

    post(data:any){
        return this.commService.post(UserAPI.addBooking(),data,null,null,true);
    }

    put(data:any, id:any){
        return this.commService.put(UserAPI.updateBooking(id),data,null,null,true);
    }

    delete(id:any){
        return this.commService.delete(UserAPI.deleteBooking(id),null,null,true);
    }

    updateStatus(id:any, statusId:any){
        return this.commService.put(UserAPI.updateStatus(id,statusId),null,null,null,true);
    }

    getBookingDetails(id:any){
        return this.commService.get(UserAPI.getBookingDetails(id),null,null,true,false);
    }

    getBookingAmount(id:any){
        return this.commService.get(UserAPI.getBookingAmount(id),null,null,true,false);
    }
}