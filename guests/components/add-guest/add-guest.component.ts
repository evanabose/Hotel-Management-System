import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { FormBase } from '@shared/contracts';
import { GuestsService } from '../../guests.service';

@Component({
  selector: 'app-add-guest',
  templateUrl: './add-guest.component.html',
  styleUrls: ['./add-guest.component.scss']
})
export class AddGuestComponent extends ComponentBase implements FormBase{
  addGuest!: FormGroup;
  guest: any;
  title = 'Add Guest';
  buttonText = 'ADD GUEST';
  editMode = false;
  id:number = 0;

  constructor(private router: Router, 
    private guestsService: GuestsService, 
    private route: ActivatedRoute){
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
      console.log(this.id);
    });
    if(this.id){
      this.editMode = true;
      this.title = 'Update Guest';
      this.buttonText = 'UPDATE GUEST';
      this.guestsService.get(this.id).subscribe((res: any) => {
        this.guest = [res[0]];
        this.addGuest.patchValue(this.guest[0]);
        console.log(this.guest[0]);
      }, (error) => {
        console.log(error);
      });
    }
  }

  buildForm(): void {
    console.log('Building form')
    this.addGuest = new FormGroup({
      id: new FormControl(0),
      name: new FormControl('',[Validators.required]),
      email: new FormControl('',[Validators.required, Validators.email]),
      address: new FormControl('',[Validators.required]),
      phoneNo: new FormControl('',[Validators.required]),
      additionalGuests: new FormControl(null,[Validators.required])
    });
  }

  onSubmit(){
    console.log(this.addGuest.value);
    if(this.editMode){
      this.guestsService.put(this.addGuest.value,this.id).subscribe((res)=> {
        this.guest = res;
        console.log(this.guest);
        alert('Guest has been updated succesfully.');
        this.router.navigate(['/secure/guests']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
    else{
      this.guestsService.post(this.addGuest.value).subscribe((res)=> {
        this.guest = res;
        console.log(this.guest);
        alert('Guest has been added succesfully.');
        this.router.navigate(['/secure/guests']);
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
    console.log('form has been loaded')
    this.buildForm();
  }
  override unload(): void {
  }

  bindForm(): void {
    
  }
  resetForm(): void {
    
  }

}
