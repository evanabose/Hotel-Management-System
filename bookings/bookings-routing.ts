import { Component, NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BookingsListComponent } from "./components/bookings-list/bookings-list.component";
import { BookingsDetailsComponent } from "./components/bookings-details/bookings-details.component";
import { AddBookingComponent } from "./components/add-booking/add-booking.component";

const routes = [
    {
        path: '',
        component: BookingsListComponent
    },
    {
        path: 'booking-detail/:id',
        component: BookingsDetailsComponent
    },
    {
        path: 'add-booking',
        component: AddBookingComponent
    },
    {
        path:'update-booking/:id',
        component: AddBookingComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BookingsRoutingModule{}