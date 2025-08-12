import { Component } from '@angular/core';
import { ComponentBase } from '@shared/abstracts/component-base';
import { RoomsService } from '../../../rooms/rooms.service';
import { GuestsService } from '../../../guests/guests.service';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent extends ComponentBase {
  totalRooms:any;
  noOfGuests:any;
  userRole:any;
  suiteRooms:any;
  stdRooms:any;
  deluxeRooms:any;
  familyRooms:any;
  rooms:any;

  constructor(private roomsService: RoomsService, 
    private guestsService: GuestsService, 
    private authService: AuthService) {
    super();
  }

  /* Public Methods */
  initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }
  subscribeEvents(): void { 
    this.roomsService.get().subscribe((res:any) => {
      this.rooms = res;
      this.totalRooms = res.length;
      this.calculateRooms();
      console.log(res);
    },
  (error) => {
    console.log('Error', error);
  })

    this.guestsService.getNoOfGuests().subscribe((res: any) => {
      this.noOfGuests = res[0].noOfGuests;
      console.log(res);
    },
      (error) => {
        console.log('Error', error);
      })
  }

  load(): void { }

  unload(): void { }
  
  calculateRooms(){
    this.suiteRooms = this.rooms.filter((x:any) => x.type === 'Suite' && x.statusId === 1).length;
    this.stdRooms = this.rooms.filter((x:any) => x.type === 'Standard' && x.statusId === 1).length;
    this.deluxeRooms = this.rooms.filter((x:any) => x.type === 'Deluxe' && x.statusId === 1).length;
    this.familyRooms = this.rooms.filter((x:any) => x.type === 'Family' && x.statusId === 1).length;
  }
}
