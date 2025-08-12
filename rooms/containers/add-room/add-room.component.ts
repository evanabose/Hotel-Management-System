import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ComponentBase } from '@shared/abstracts/component-base';
import { FormBase } from '@shared/contracts';
import { RoomsService } from '../../rooms.service';

@Component({
  selector: 'app-add-room',
  templateUrl: './add-room.component.html',
  styleUrls: ['./add-room.component.scss']
})
export class AddRoomComponent extends ComponentBase implements FormBase{
  addRoom!: FormGroup;
  room: any;
  title = 'Add Room';
  buttonText = 'ADD ROOM';
  editMode = false;
  id:number = 0;

  constructor(private router: Router, private roomService: RoomsService, private route: ActivatedRoute){
    super();
    this.route.params.subscribe((params: Params)=>{
      this.id = +params['id'];
      console.log(this.id);
    });
    if(this.id){
      this.editMode = true;
      this.title = 'Update Room';
      this.buttonText = 'UPDATE ROOM';
      this.roomService.getRoomById(this.id).subscribe((res: any) => {
        this.room = [res[0]];
        this.addRoom.patchValue(this.room[0]);
        console.log(this.room[0]);
      }, (error) => {
        console.log(error);
      });
    }
  }

  buildForm(): void {
    this.addRoom = new FormGroup({
      id: new FormControl(0),
      floorNo: new FormControl(null,[Validators.required]),
      type: new FormControl('',[Validators.required]),
      price: new FormControl(null,[Validators.required]),
      statusId: new FormControl('',[Validators.required])
    });
  }

  onSubmit(){
    console.log(this.addRoom.value);
    if(this.editMode){
      this.roomService.put(this.addRoom.value,this.id).subscribe((res)=> {
        this.room = res;
        console.log(this.room);
        alert('Room has been updated successfully.');
        this.router.navigate(['/secure/rooms']);
      }, (error) => {
        console.log('Error', error);
      }
    )}
    else{
      this.roomService.post(this.addRoom.value).subscribe((res)=> {
        this.room = res;
        console.log(this.room);
        alert('Room has been added successfully.');
        this.router.navigate(['/secure/rooms']);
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
