import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { BookingsService } from '../../bookings.service';
import { GuestsService } from '../../../guests/guests.service';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-bookings-details',
  templateUrl: './bookings-details.component.html',
  styleUrls: ['./bookings-details.component.scss']
})
export class BookingsDetailsComponent extends ComponentBase {
  id!:number;
  booking!:any;
  bookingId!:number;
  userRole: any;
  bookingDetails:any;
  roomType:any;
  noOfDays:any;
  amount:any;
  checkoutId:any;

  constructor(private route: ActivatedRoute, 
    private bookingsService: BookingsService, 
    private guestsService: GuestsService, 
    private router:Router, 
    private authService: AuthService) {
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
    });
    this.bookingsService.get(this.id).subscribe((res: any) => {
      this.booking = res;
      console.log(this.booking);
      this.booking.forEach((booking:any) => {
        this.guestsService.getGuestName(booking.guestId).subscribe(
          (guestNameRes: any) => {
              booking.guestName = guestNameRes[0].name;
            console.log(guestNameRes);
          },
          (error: any) => {
            console.error('Error', error);
          })
      })
    }, (error) => {
      console.log(error);
    });
  }

   onStart(id:any){
    this.bookingId = id;
   }

   onCancelBooking(){
    console.log(this.booking[0].statusId);
      this.bookingsService.updateStatus(this.bookingId,4).subscribe((res: any) => {
        alert('Booking has been cancelled successfully.')
        this.router.navigate(['/secure/bookings']);
      }, (error) => {
        console.log(error);
      });
   }

   onCheckOut(id:any){
    this.checkoutId = id;
        this.bookingsService.getBookingAmount(id).subscribe((res:any) => {
          this.bookingDetails = res;
          console.log(this.bookingDetails)
          this.roomType = this.bookingDetails[0].type;
          this.noOfDays = this.bookingDetails[0].noOfDays;
          this.amount = this.bookingDetails[0].amount;
          this.bookingDetails.forEach((booking:any) => {
            this.guestsService.getGuestName(booking.guestId).subscribe(
              (guestNameRes: any) => {
                  booking.guestName = guestNameRes[0].name;
                console.log(guestNameRes);
              },
              (error: any) => {
                console.error('Error', error);
              })
          })
        }, (error:any) =>{
          console.error('Error', error);
        })
   }

   onCheckOutBooking(){
    console.log(this.booking[0].statusId);
    this.bookingsService.updateStatus(this.checkoutId,5).subscribe((res:any)=>{
      alert('Room has been checked out successfully.');
      this.router.navigate(['/secure/bookings']);
    }, (error:any)=>{
      console.error('Error', error);
    })
   }
 
  subscribeEvents(): void {
  }

  initVariables(): void {
    this.userRole = this.authService.getUserRole().role;
  }

  load(): void {
    
  }
  unload(): void {
    
  }
  
}
