import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Veg } from './veg/veg';
import { NonVeg } from './non-veg/non-veg';
import { Drinks } from './drinks/drinks';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { About } from './about/about';
import { Gallery } from './gallery/gallery';
import { Databind } from './databind/databind';
import { Directvedemo } from './directvedemo/directvedemo';
import { Pipedemo } from './pipedemo/pipedemo';
import { Formsdemo } from './formsdemo/formsdemo';
import { Servicedemo } from './servicedemo/servicedemo';
import { APIInt } from './api-int/api-int';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'veg', component: Veg },
  { path: 'nonveg', component: NonVeg },
  { path: 'drinks', component: Drinks },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'about', component: About },
  { path: 'gallery', component: Gallery }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}