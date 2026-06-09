import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Gallery } from './gallery/gallery';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Drinks } from './drinks/drinks';
import { NonVeg } from './non-veg/non-veg';
import { Veg } from './veg/veg';
import { About } from './about/about';
import { Databind } from './databind/databind';
import { Directvedemo } from './directvedemo/directvedemo';
import { Pipedemo } from './pipedemo/pipedemo';
import { Formsdemo } from './formsdemo/formsdemo';
import { Servicedemo } from './servicedemo/servicedemo';
import { APIInt } from './api-int/api-int';

@NgModule({
  declarations: [
    App,
    Home,
    Gallery,
    Login,
    Signup,
    Drinks,
    NonVeg,
    Veg,
    About,
    Databind,
    Directvedemo,
    Pipedemo,
    Formsdemo,
    Servicedemo,
    APIInt,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
