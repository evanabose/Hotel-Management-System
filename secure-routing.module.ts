import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SecureComponent } from './secure.component';
import { AuthorizationGuard } from '@core/guards/authorization.guard';

const routes: Routes = [
    {
        path: '',
        component: SecureComponent,
        children: [
            {
                path: 'dashboard',
                loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
            },
            {
                path: 'profile',
                loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule)
            },
            {
                path: 'dev-guide',
                loadChildren: () => import('./dev-guide/dev-guide.module').then(m => m.DevGuideModule)
            },
            {
                path: 'rooms',
                loadChildren: () => import('./rooms/rooms.module').then(m => m.RoomsModule),
                canActivateChild: [AuthorizationGuard]
            },
            {
                path: 'bookings',
                loadChildren: () => import('./bookings/bookings.module').then(m => m.BookingsModule),
                canActivateChild: [AuthorizationGuard]
            },
            {
                path: 'guests',
                loadChildren: () => import('./guests/guests.module').then(m => m.GuestsModule),
                canActivateChild: [AuthorizationGuard]
            },
            {
                path: 'employees',
                loadChildren: () => import('./employees/employees.module').then(m => m.EmployeesModule),
                canActivateChild: [AuthorizationGuard]
            },
            {
                path: '**',
                redirectTo: 'dashboard', pathMatch: 'full'
            }
        ]
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SecureRoutingModule { }
