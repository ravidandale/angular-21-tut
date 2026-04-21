import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
// import { NgIf } from "../../../node_modules/@angular/common/types/_common_module-chunk";
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-reactive-form',
  imports: [FormsModule, ReactiveFormsModule, NgIf],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  // name= new FormControl('hey');
  // password= new FormControl('321');


  // displayValue(){
     
  //   console.log(this.name.value,this.password.value);
    
  // }
  // setValues(){
  //   this.name.setValue('peter');
  //   this.password.setValue('1234')
  // }


  //reactive form 
  profileForm=new FormGroup({
    name:new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required,Validators.minLength(5)]),
    email:new FormControl('',[Validators.required, Validators.maxLength(50)])

  })
get name() {
  return this.profileForm.get('name');
}
get password() {
  return this.profileForm.get('password');
}get email() {
  return this.profileForm.get('email');
}
  onSubmit(){
    console.log(this.profileForm.value.email);
  }

  // setVal(){
  //   this.profileForm.setValue({
  //     names:'Jones',  
  //     passwords:'2321',
  //     emails:'jones@test.com'

  //   })
  // }
}
