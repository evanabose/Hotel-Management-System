import { Injectable } from '@angular/core';
import { CommunicationService } from '@core/services/communication.service';
import { UserAPI } from '@shared/constants/api-endpoints/user-api.const';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor(private commService: CommunicationService) { }

  put(data:any){
    return this.commService.put(UserAPI.updatePassword(),data,null,null,true);
  }
}
