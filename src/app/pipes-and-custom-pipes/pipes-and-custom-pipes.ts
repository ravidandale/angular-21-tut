import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CurrencyConvertorPipe } from '../pipe/currency-convertor-pipe';

@Component({
  selector: 'app-pipes-and-custom-pipes',
  imports: [CommonModule,CurrencyConvertorPipe],
  templateUrl: './pipes-and-custom-pipes.html',
  styleUrl: './pipes-and-custom-pipes.css',
})
export class PipesAndCustomPipes {

  title="myself ravi..!!";
  date=new Date();


  //Custom Pipes

  amount=20;


}
