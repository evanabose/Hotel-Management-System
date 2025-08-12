import { NgModule } from "@angular/core";
import { SecureSharedModule } from "../secure-shared/secure-shared.module";
import { GuestsRoutingModule } from "./guests.routing";
import { SharedModule } from "@shared/shared.module";
import { GuestsListComponent } from './components/guests-list/guests-list.component';
import { AddGuestComponent } from './components/add-guest/add-guest.component';
import { GuestsDetailComponent } from './components/guests-detail/guests-detail.component';

@NgModule({
    declarations: [
    GuestsListComponent,
    AddGuestComponent,
    GuestsDetailComponent
  ],
    imports: [
        SecureSharedModule,
        GuestsRoutingModule,
        SharedModule
    ]
})

export class GuestsModule{
    
}