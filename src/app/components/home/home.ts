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
    console.log('Constructor running...', {
      environment: typeof window === 'undefined' ? 'server' : 'browser',
      time: new Date().toLocaleTimeString()
    });
    // This timestamp will be captured during SSR
    this.serverTime = new Date().toLocaleTimeString();
  }

  ngOnInit() {
    console.log('ngOnInit running...', {
      environment: 'browser', // ngOnInit only runs in the browser
      time: new Date().toLocaleTimeString()
    });
    // This will run during client-side hydration
    this.isHydrated = true;
  }

  incrementCount() {
    this.clickCount++;
  }
}