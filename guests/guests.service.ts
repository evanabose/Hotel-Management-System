import { Injectable } from "@angular/core";
import { CommunicationService } from "@core/services/communication.service";
import { UserAPI } from "@shared/constants/api-endpoints/user-api.const";

@Injectable({
    providedIn: 'root'
})

export class GuestsService{
    constructor(private commService: CommunicationService){}
    
    get(id?:any, guestName?:any){
        return this.commService.get(UserAPI.getGuests(id, guestName),null,'Loading',true,false);
    }

    getGuestName(id:any){
        return this.commService.get(UserAPI.getGuestName(id),null,'Loading',true,false);
    }
    
    getNoOfGuests(){
        return this.commService.get(UserAPI.getNoOfGuests(),null,'Loading',true,false);
    }

    post(data:any){
        console.log(data);
        return this.commService.post(UserAPI.addGuest(),data,null,null,true);
    }

    put(data:any, id:any){
        return this.commService.put(UserAPI.updateGuest(id),data,null,null,true);
    }

    delete(id:any){
        return this.commService.delete(UserAPI.deleteGuest(id),null,null,true);
    }
}