import { Component } from '@angular/core';
import { ComponentBase } from '@shared/abstracts/component-base';
import { RoomsService } from '../../rooms.service';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.scss']
})
export class RoomsComponent extends ComponentBase{
  rooms: any;
  filteredRooms: any;
  filteredType!: any;
  filteredStatus!: any;
  userRole:any;

  constructor(private roomsService: RoomsService, private router: Router, private authService: AuthService){
    super();
  }

  override initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }
  
  subscribeEvents(){this.roomsService.get().subscribe((res) => {
    this.rooms = res;
    this.filteredRooms = res;
    console.log(this.rooms);
  }, (error) => {
    console.error('Error', error);
  })}

  onClick(id:number){
    this.router.navigate(['/secure/rooms/room-details', id]);
  }

  filterByType(type?:any){
    if(type){
      this.filteredType = type;
      this.roomsService.get(null,type,this.filteredStatus).subscribe((res) => {
        this.filteredRooms = res;
        console.log("Filtered by type: ", this.filteredRooms);
      }, (error) => {
        this.filteredRooms = null;
        console.error('Error', error);
    })
    }
    else {
      this.filteredType = null;
      this.filteredStatus = null;
      this.roomsService.get().subscribe((res) => {
          this.filteredRooms = res;
          console.log("All rooms: ", this.filteredRooms);
      }, (error) => {
          console.error('Error', error);
      });
  }
  }

  filterByStatus(statusId:any){
    if(statusId){
      this.filteredStatus = statusId;
      this.roomsService.get(null,this.filteredType,statusId).subscribe((res) =>{
        this.filteredRooms = res;
        console.log("Filtered by status: ", this.filteredRooms);
      }, (error) => {
        this.filteredRooms = null;
        console.error('Error', error);
      })
    }
    else {
      this.filteredType = null;
      this.filteredStatus = null;
      this.roomsService.get().subscribe((res) => {
          this.filteredRooms = res;
          console.log("All rooms: ", this.filteredRooms);
      }, (error) => {
          console.error('Error', error);
      });
  }
  }

  override load(){
    return null;
  }
  override unload(){
    return null;
  }

  getStatusColor(statusId: number): string {
    switch (statusId) {
        case 1:
            return 'available-color'; 
        case 2:
            return 'booked-color'; 
        default:
            return '';
  }

}
}
