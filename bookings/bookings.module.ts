import { NgModule } from "@angular/core";
import { SharedModule } from "@shared/shared.module";
import { SecureSharedModule } from "../secure-shared/secure-shared.module";
import { BookingsListComponent } from './components/bookings-list/bookings-list.component';
import { BookingsRoutingModule } from "./bookings-routing";
import { BookingsDetailsComponent } from './components/bookings-details/bookings-details.component';
import { AddBookingComponent } from './components/add-booking/add-booking.component';

@NgModule({
    declarations:[
    BookingsListComponent,
    BookingsDetailsComponent,
    AddBookingComponent
  ],
    imports:[
        SharedModule,
        BookingsRoutingModule,
        SecureSharedModule 
    ]
})

export class BookingsModule{}