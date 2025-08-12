import { Component } from '@angular/core';
import { GuestsService } from '../../guests.service';
import { Router } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-guests-list',
  templateUrl: './guests-list.component.html',
  styleUrls: ['./guests-list.component.scss']
})
export class GuestsListComponent extends ComponentBase{
  guests: any;
  filteredGuests:any;
  searchTitle: string = '';
  userRole:any;

  constructor(private guestsService: GuestsService, private router: Router, private authService: AuthService){
    super();
  }
  initVariables(){
    this.userRole = this.authService.getUserRole().role;
  }
  subscribeEvents(){this.guestsService.get().subscribe((res) => {
    this.guests = res;
    this.filteredGuests = res;
    console.log(this.guests);
  }, (error) => {
    console.error('Error', error);
  })}

  onClick(id:number){
    this.router.navigate(['/secure/guests/guest-detail', id]);
  }

  onSearch(){
    var data = this.guests.filter((x:any) => x.name.toLowerCase().includes(this.searchTitle.toLowerCase()));
    if(data){
      this.filteredGuests = data;
    }
    else{
      this.filteredGuests = this.guests;
    }
  }

  load(){
    return null;
  }
  unload(){
    return null;
  }

}
