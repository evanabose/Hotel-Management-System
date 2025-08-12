import { NgModule } from "@angular/core";
import { RoomsComponent } from "./containers/room-list/rooms.component";
import { RouterModule } from "@angular/router";
import { AddRoomComponent } from "./containers/add-room/add-room.component";
import { RoomDetailsComponent } from "./containers/room-details/room-details.component";

const routes = [
    {
        path: '',
        component: RoomsComponent
    },
    {
        path:'add-room',
        component: AddRoomComponent
    },
    {
        path: 'room-details/:id',
        component: RoomDetailsComponent
    },
    {
        path:'update-room/:id',
        component: AddRoomComponent
    }

]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoomsRoutingModule{}