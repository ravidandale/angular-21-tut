import { Component, computed, effect, input, isWritableSignal, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {

  data: WritableSignal<number | string>=signal(10);
  
  updateSignal(){

    
  }

  x=signal(10);
  y=signal(20);
  z=computed(()=>this.x() + this.y());

  showValue(){
    console.log(this.z());
   this.x.set(100);
    console.log(this.z());
  }


  userName=signal("Ravi");
  count = signal(0)
  displayHeading=false

  constructor(){
    effect(()=>{
      if(this.count()==2){
        this.displayHeading=true
        setTimeout(() => {
          
        }, 3000);
       
      }
      else{
        this.displayHeading=false;
      }
    })
  }

  toggleValue(){
    this.count.set(this.count()+1);

  }


  showUser(){
    console.log(this.userName());
  }
  


}