import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Dashboard } from './components/dashboard/dashboard';
import { Users } from './components/users/users';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { RouterOutlet } from '@angular/router';
import path from 'path';
import { Contact } from './components/contact/contact';
import { Services } from './components/services/services';

export const routes: Routes = [
    {path:'', redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'dashboard',component:Dashboard},
    {path:'users',component:Users},
    {path:'navbar',component:Navbar},
    {path:'footer',component:Footer},
    {path:'contact',component:Contact},
    {path:'services',component:Services}

];
