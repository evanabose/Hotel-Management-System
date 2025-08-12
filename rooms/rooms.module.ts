import { NgModule } from "@angular/core";
import { RoomsComponent } from "./containers/room-list/rooms.component";
import { SharedModule } from "@shared/shared.module";
import { RoomsRoutingModule } from "./rooms-routing.module";
import { SecureSharedModule } from "../secure-shared/secure-shared.module";
import { AddRoomComponent } from './containers/add-room/add-room.component';
import { RoomDetailsComponent } from './containers/room-details/room-details.component';

@NgModule({
    declarations: [
        RoomsComponent,
        AddRoomComponent,
        RoomDetailsComponent
    ],
    imports: [
        SharedModule,
        RoomsRoutingModule,
        SecureSharedModule
    ]
})

export class RoomsModule { }