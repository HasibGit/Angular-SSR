import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  isHydrated = false;
  clickCount = 0;
  serverTime: string;

  constructor() {
    // This timestamp will be captured during SSR
    this.serverTime = new Date().toLocaleTimeString();
  }

  ngOnInit() {
    // This will run during client-side hydration
    this.isHydrated = true;
  }

  incrementCount() {
    this.clickCount++;
  }
}