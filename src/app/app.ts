import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Dashboard } from './components/dashboard/dashboard';
import { Users } from './components/users/users';


@Component({
  selector: 'app-root',
  
  imports: [RouterOutlet,Navbar,Footer,Dashboard,Users],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone:true
})
export class App {
  
}
