import { Component } from '@angular/core';
import { BookingsService } from '../../bookings.service';
import { ComponentBase } from '@shared/abstracts/component-base';
import { Router } from '@angular/router';
import { GuestsService } from '../../../guests/guests.service';
import { Observable } from 'rxjs';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-bookings-list',
  templateUrl: './bookings-list.component.html',
  styleUrls: ['./bookings-list.component.scss']
})
export class BookingsListComponent extends ComponentBase{
  bookings: any;
  userRole:any;

  constructor(private bookingsService: BookingsService, 
    private guestsService: GuestsService, 
    private router: Router, 
    private authService: AuthService){
    super();
  }
  
  initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }

  subscribeEvents(): void {
    this.bookingsService.get().subscribe(
      (res: any) => {
        this.bookings = res;
  
        this.bookings.forEach((booking: any) => {
          this.guestsService.getGuestName(booking.guestId).subscribe(
            (guestNameRes: any) => {
                booking.guestName = guestNameRes[0].name;
              console.log(guestNameRes);
            },
            (error: any) => {
              console.error('Error', error);
            }
          );
        });
        console.log(this.bookings);
      },
      (error: any) => {
        console.error('Error', error);
      }
    );
  }

  onClick(id:number){
    this.router.navigate(['/secure/bookings/booking-detail', id]);
  }

  load(){
    return null;
  }
  unload(){
    return null;
  }

  filterByStatus(statusId:any){
    if(statusId){
      this.bookingsService.get(null,statusId).subscribe((res) =>{
        this.bookings = res;
        console.log("Filtered by status: ", this.bookings);
        this.bookings.forEach((booking: any) => {
          this.guestsService.getGuestName(booking.guestId).subscribe(
            (guestNameRes: any) => {
                booking.guestName = guestNameRes[0].name;
              console.log(guestNameRes);
            },
            (error: any) => {
              console.error('Error', error);
            }
          );
        });
      }, (error) => {
        this.bookings = null;
        console.error('Error', error);
      })
    }
    else {
      this.bookingsService.get().subscribe((res) => {
          this.bookings = res;
          console.log("All rooms: ", this.bookings);
          this.bookings.forEach((booking: any) => {
            this.guestsService.getGuestName(booking.guestId).subscribe(
              (guestNameRes: any) => {
                  booking.guestName = guestNameRes[0].name;
                console.log(guestNameRes);
              },
              (error: any) => {
                console.error('Error', error);
              }
            );
          });
      }, (error) => {
          console.error('Error', error);
      });
  }
  }

  getStatusColor(statusId: number): string {
    switch (statusId) {
        case 3:
            return 'confirmed-color'; 
        case 4:
            return 'cancelled-color'; 
        case 5:
            return 'checked-out-color'; 
        default:
            return '';
  }
}
}

