import { Injectable } from "@angular/core";
import { CommunicationService } from "@core/services/communication.service";
import { UserAPI } from "@shared/constants/api-endpoints/user-api.const";

@Injectable({
    providedIn: 'root'
})
export class RoomsService{
    constructor(private commService: CommunicationService){}

    get(id?:any, type?:any, statusId?:any){
        return this.commService.get(UserAPI.getRooms(id,type,statusId),null,'Loading',true,false);
    }

    getRoomById(id:any){
        return this.commService.get(UserAPI.getRoomById(id),null,'Loading',true,false);
    }

    getAvailableRooms(){
        return this.commService.get(UserAPI.getAvailableRooms(),null,'Loading',true,false);
    }

    post(data:any){
        console.log(data);
        return this.commService.post(UserAPI.addRoom(),data,null,null,true);
    }

    put(data: any, id: any){
        console.log(data);
        return this.commService.put(UserAPI.updateRoom(id),data,null,null,true);
    }

    deleteRoom(id:any){
        return this.commService.delete(UserAPI.deleteRoom(id),null,null,true);
    }
}