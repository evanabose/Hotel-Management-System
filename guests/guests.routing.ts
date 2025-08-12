import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { GuestsListComponent } from "./components/guests-list/guests-list.component";
import { AddGuestComponent } from "./components/add-guest/add-guest.component";
import { GuestsDetailComponent } from "./components/guests-detail/guests-detail.component";

const routes = [
    {
        path: '',
        component: GuestsListComponent
    },
    {
        path: 'add-guest',
        component: AddGuestComponent
    },
    {
        path: 'update-guest/:id',
        component: AddGuestComponent
    },
    {
        path: 'guest-detail/:id',
        component: GuestsDetailComponent
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class GuestsRoutingModule{
}