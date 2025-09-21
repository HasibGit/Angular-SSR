import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent implements OnInit {
  isHydrated = false;
  buildTime: string;
  currentTime = new Date().toLocaleTimeString();

  constructor() {
    // This will be the same for all users since it's pre-rendered
    this.buildTime = new Date().toLocaleTimeString();
  }

  ngOnInit() {
    this.isHydrated = true;
    
    // Update current time every second after hydration
    setInterval(() => {
      this.currentTime = new Date().toLocaleTimeString();
    }, 1000);
  }
}