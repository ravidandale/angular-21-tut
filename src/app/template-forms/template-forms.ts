import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-forms',
  standalone: true,
  imports: [FormsModule, CommonModule], // 🔥 MUST
  templateUrl: './template-forms.html',
  styleUrls: ['./template-forms.css']
})
export class TemplateForms {

  userDetails: any;

  addDetails(form: any) {
    this.userDetails = form.value;
  }
}