import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
// import { Login } from "./login/login";
// import { Logout } from './logout/logout';
// import { Signup } from './signup/signup';
import { FetchComponent } from './fetch-component/fetch-component';

import { Counter } from './counter/counter';
import { Events } from './events/events';
import { FoorLoopAndArray } from './foor-loop-and-array/foor-loop-and-array';
import { Signals } from './signals/signals';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { ToDoList } from './to-do-list/to-do-list';
import { DyanamicStyling } from './dyanamic-styling/dyanamic-styling';
import { Directive } from './directive/directive';
import { Header } from './header/header';
import { Profiles } from './profiles/profiles';
import { ReactiveForm } from './reactive-form/reactive-form';
import { TemplateForms } from './template-forms/template-forms';
import { User } from "./user/user";
import { ReuseComponent } from './reuse-component/reuse-component';
import { PipesAndCustomPipes } from './pipes-and-custom-pipes/pipes-and-custom-pipes';
import { ProductService } from './services/product-service';
import { ApiService } from './services/api-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, Counter, Events, FoorLoopAndArray, Signals, TwoWayBinding, ToDoList, DyanamicStyling,
    Directive, Header, ReactiveForm, TemplateForms, User, ReuseComponent,PipesAndCustomPipes],
  templateUrl: './app.html',
styleUrls: ['./app.css']})

export class App {

  // reuse component

  students=['Ravi','Ashish','Pavan','Shree','Cat'];


  userName="Bruce"
  city="Pune";
 
  protected readonly title = signal('Angular-21-tutorial');
  name = "Ravi";

  onUserChange(user:string){
    
this.userName=user;
  }
  
  handleClickEvent(){
    // alert("Function called..!!");
    console.log("Function Called")
    this.otherFunction();
  }

  otherFunction(){
    console.log("Other Functionn Called");
  }

  Sum(a:number, b:number){
    console.log(a+ b);

  }


 
  //-----------PIPES------------------


  // ------------Services------------------

//   productData: {
//     name: string;
//     Company: string;
//     Price: string;
// }[] | undefined;

//   constructor( private productService:ProductService){

//   }

//   getProductData(){
//     this.productData=this.productService.getProductData();


//   }


// API Call Services


productData: any[] = [];
users:any;
constructor (private apiservice:ApiService ){

}

ngOnInit(){
 this.apiservice.getProductList().subscribe((data: any) => {
  console.log(data);
  this.productData = data.products; 
});
}
}
