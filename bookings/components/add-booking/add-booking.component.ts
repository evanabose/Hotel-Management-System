import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { FormBase } from '@shared/contracts';
import { RoomsService } from '../../../rooms/rooms.service';
import { BookingsService } from '../../bookings.service';

@Component({
  selector: 'app-add-booking',
  templateUrl: './add-booking.component.html',
  styleUrls: ['./add-booking.component.scss']
})
export class AddBookingComponent extends ComponentBase implements FormBase{
  addBooking!: FormGroup;
  booking: any;
  title = 'Add Booking';
  buttonText = 'ADD BOOKING';
  editMode = false;
  id:number = 0;
  disabled = false;

  constructor(private router: Router, 
    private bookingsService: BookingsService, 
    private route: ActivatedRoute){
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
      console.log(this.id);
    });
    if(this.id){
      this.editMode = true;
      this.disabled = true;
      this.title = 'Update Booking';
      this.buttonText = 'UPDATE BOOKING';
      this.bookingsService.get(this.id).subscribe((res: any) => {
        this.booking = [res[0]];
        // const roomNumber = this.booking[0].roomId % 100;
        // this.addBooking.value.roomId = roomNumber;
        this.addBooking.patchValue({
          id: this.booking[0].id,
          roomId: this.booking[0].roomId % 100,
          guestId: this.booking[0].guestId,
          inDetails: this.booking[0].inDetails,
          outDetails: this.booking[0].outDetails,
          statusId: this.booking[0].statusId
        });
        console.log('Add booking',this.addBooking.value)
      }, (error) => {
        console.log(error);
      });
    }
  }

  buildForm(): void {
    this.addBooking = new FormGroup({
      id: new FormControl(0),
      roomId: new FormControl(null,[Validators.required]),
      guestId: new FormControl(null,[Validators.required]),
      inDetails: new FormControl(null,[Validators.required]),
      outDetails: new FormControl(null,[Validators.required]),
      statusId: new FormControl('', [Validators.required])
    });
  }

  onSubmit(){
    console.log(this.addBooking.value);
    if(this.editMode){
      this.bookingsService.put(this.addBooking.value,this.id).subscribe((res)=> {
        this.booking = res;
        console.log(this.booking);
        alert('Booking has been updated successfully.');
        this.router.navigate(['/secure/bookings']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
    else{
      this.bookingsService.post(this.addBooking.value).subscribe((res)=> {
        this.booking = res;
        console.log(this.booking);
        alert('Booking has been added successfully.');
        this.router.navigate(['/secure/bookings']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
  }

  override subscribeEvents(): void {
    
  }

  override initVariables(): void {
    
  }

  override load(): void {
    this.buildForm();
  }
  override unload(): void {
  }

  bindForm(): void {
    
  }
  resetForm(): void {
    
  }

}
