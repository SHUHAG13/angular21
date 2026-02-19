import { CommonModule, DatePipe, NgForOf } from '@angular/common';
import { Component, Pipe, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { ThemeService } from './theme-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, FormsModule, CommonModule, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

 constructor(public themeService:ThemeService) {
 
 }
}
