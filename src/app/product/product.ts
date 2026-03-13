import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [];
  constructor(private apiservice:Apiservice, private cdr:ChangeDetectorRef){}

  ngOnInit(){
    this.apiservice.getproducts().subscribe((data:any) => {
      this.products = data;
    });
  }
}
