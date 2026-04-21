import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reuse-component',
  imports: [],
  templateUrl: './reuse-component.html',
  styleUrl: './reuse-component.css',
})
export class ReuseComponent {

  @Input() student:string='';
}
