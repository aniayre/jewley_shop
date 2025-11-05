import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { About } from './about/about';
import { Contactus } from './contactus/contactus';
import { Blog } from './blog/blog';
import { Loginpage } from './loginpage/loginpage';
import { Shoping } from './shoping/shoping';
import { Category } from './category/category';
import { Product } from './product/product';
import { Register } from './register/register';

export const routes: Routes = [
    { path: '', component: Homepage },
    { path: 'about', component: About },
    { path: 'contactus', component: Contactus },
    { path: 'blog', component: Blog },
    { path: 'loginpage', component: Loginpage },
    { path: 'shoping', component: Shoping },
    { path: 'category', component: Category },
    { path: 'product', component: Product },
    { path: 'register', component: Register },
];
