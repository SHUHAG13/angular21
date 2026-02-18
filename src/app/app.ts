import { CommonModule, DatePipe, NgForOf } from '@angular/common';
import { Component, Pipe, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   mobile:number = 1;
 
  roll: number = 1122;
  name: string = "Israfil sohan";
  isActive: boolean = true;
  CURRENTdATE: Date = new Date();
  employees:string[] = ["sohan", "shuhag", "Sakhwat", "sohel"];  array: number[] = [1, 2, 3, 4, 5];

  employee1={
    name:"sohan",
    age:22,
    salary:50000,
    info:function()
    {
     console.log("Employee info: " + this.name);
    }

  }




  constructor() {
   
  }
}
