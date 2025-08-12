import { Component } from '@angular/core';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { GuestsService } from '../../guests.service';
import { BookingsService } from '../../../bookings/bookings.service';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-guests-detail',
  templateUrl: './guests-detail.component.html',
  styleUrls: ['./guests-detail.component.scss']
})
export class GuestsDetailComponent extends ComponentBase{
  id!:number;
  guestId!:number;
  guest:any;
  amount:any;
  noOfRooms:any;
  userRole:any;
  roomNumbers:any;

  constructor(private route: ActivatedRoute, private guestsService: GuestsService, private bookingsService: BookingsService, private router:Router, private authService: AuthService) {
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
    });
    this.guestsService.get(this.id).subscribe((res: any) => {
      this.guest = [...res];
      console.log(this.guest);
    }, (error) => {
      console.log(error);
    });
   }

   onStartDelete(id:any){
    this.guestId = id;
   }

   onDeleteGuest(){
    this.guestsService.delete(this.guestId).subscribe((res: any) => {
      alert('Guest has been deleted successfully.')
      this.router.navigate(['/secure/guests']);
    }, (error) => {
      console.log(error);
    });
   }

   onViewDetails(id:any){
    this.bookingsService.getBookingDetails(id).subscribe((res:any) => {
      console.log(res);
      this.amount = res[0].amount;
      this.noOfRooms = res[0].numberOfRooms;
      this.roomNumbers = res[0].roomNumbers;
    }, (error) => {
      console.log(error);
    })
   }
 
  override subscribeEvents(): void {
  }

  initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }

  override load(): void {
    
  }
  override unload(): void {
    
  }
}
