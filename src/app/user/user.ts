import { Component, Input, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

@Input()user:string='';
@Input()city:string='';


  //   name: null|string="";

  // constructor(private route: ActivatedRoute){

  // }

  // ngOnInit(){
  //   this.route.params.subscribe((params) => {
  //     console.log(params);
  //     this.name=params['name'];

  //   })

  // }

  //pasing the data form parent to child componeont


}