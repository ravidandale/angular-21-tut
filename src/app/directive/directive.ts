import { Component } from '@angular/core';
import { NgSwitch, NgSwitchCase } from "../../../node_modules/@angular/common/types/_common_module-chunk";
// import { NgForOf } from "../../../node_modules/@angular/common/types/_common_module-chunk";

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directive',
  imports: [CommonModule],
  templateUrl: './directive.html',
  styleUrl: './directive.css',
})
export class Directive  {

students = ["Ravi", "Sam", "Vira", "Peter", "Jack"];
studentData = [
  {
    name: 'Ravi',
    age: '28',
    email: 'ravi@test.com'
  },
  {
    name: 'Amit',
    age: '30',
    email: 'amit@test.com'
  },
  {
    name: 'Neha',
    age: '25',
    email: 'neha@test.com'
  },
  {
    name: 'Priya',
    age: '27',
    email: 'priya@test.com'
  },
  {
    name: 'Rahul',
    age: '32',
    email: 'rahul@test.com'
  },
  {
    name: 'Sneha',
    age: '26',
    email: 'sneha@test.com'
  },
  {
    name: 'Vikas',
    age: '29',
    email: 'vikas@test.com'
  },
  {
    name: 'Anjali',
    age: '24',
    email: 'anjali@test.com'
  },
  {
    name: 'Karan',
    age: '31',
    email: 'karan@test.com'
  },
  {
    name: 'Pooja',
    age: '28',
    email: 'pooja@test.com'
  }
];

 


 color = "black";

changeColor(color: string) {
  this.color = color;
}

}
