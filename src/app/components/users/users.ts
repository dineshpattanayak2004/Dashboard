import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
 selector:'app-users',
 standalone:true,
 imports:[CommonModule],
 templateUrl:'./users.html',
 styleUrls:['./users.css']
})
export class Users{

 users=[
  {
   name:'Dinesh',
   email:'dinesh@gmail.com'
  },
  {
   name:'Ananya',
   email:'ananya@gmail.com'
  },
  {
   name:'Somesh',
   email:'somesh@gmail.com'
  }
 ];

}