import { Component } from '@angular/core';
import { Filter } from './filter/filter';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [Filter],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {

  constructor(private router:Router) {}
  openProductDetails() {
    this.router.navigate(['/productdetails']);
  }
  
}
