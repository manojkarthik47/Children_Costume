import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {

   constructor(private router:Router) {}
  openProductDetails() {
    this.router.navigate(['/productdetails']);
  }
}
