import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  constructor(){
    console.log('Product Services Called');    
  }

  getProductData(){
    return [
      {
        name:"Mobile", Company:"Vivo", Price:"42000"
      },
       {
        name:"Laptop", Company:"HP", Price:"52000"
      }, {
        name:"TV", Company:"Sony", Price:"650000"
      }
    ]
  }
}
