import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { RoomsService } from '../../rooms.service';
import { AuthService } from '@core/services/auth.service';


@Component({
  selector: 'app-room-details',
  templateUrl: './room-details.component.html',
  styleUrls: ['./room-details.component.scss']
})
export class RoomDetailsComponent extends ComponentBase{
  id!:number;
  roomId!:number;
  room:any;
  userRole:any;
  roomNumber?:number;

  constructor(private route: ActivatedRoute, private roomsService: RoomsService, private router:Router, private authService: AuthService) {
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
    });
    this.roomsService.getRoomById(this.id).subscribe((res: any) => {
      this.room = [...res];
      console.log(this.room);
      this.roomNumber = res[0].floorNo * 100 + res[0].id;
      console.log(this.roomNumber)
    }, (error) => {
      console.log(error);
    });
   }

   onStartDelete(id:any){
    this.roomId = id;
   }

   onDeleteRoom(){
    this.roomsService.deleteRoom(this.roomId).subscribe((res: any) => {
      alert('Room has been deleted successfully.')
      this.router.navigate(['/secure/rooms']);
    }, (error) => {
      console.log(error);
    });
   }
 
  override subscribeEvents(): void {
  }

  override initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }

  override load(): void {
    
  }
  override unload(): void {
    
  }
}