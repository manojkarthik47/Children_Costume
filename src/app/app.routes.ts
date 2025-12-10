import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { ProductList } from './components/product-list/product-list';
import { Categories } from './components/categories/categories';
import { ProductDetails } from './components/product-details/product-details';

export const routes: Routes = [

    {path:'',component: Home},
    {path:'products',component:ProductList},
    {path:'categories',component:Categories},
    {path:'productdetails',component:ProductDetails}
    
];
