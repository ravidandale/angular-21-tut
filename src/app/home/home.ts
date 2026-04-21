import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  users = [

    {
      id: '1',
      name: 'Ravi',
      age: 28,
      email: 'ravi@test.com'
    },

    {
      id: '2',
      name: 'Hey',
      age: 24,
      email: 'hey@test.com'
    },
    {
      id: '3',
      name: 'Yash',
      age: 29,
      email: 'yash@test.com'
    },
    {
      id: '4',
      name: 'peter',
      age: 28,
      email: 'peter@test.com'
    }

  ]
}
