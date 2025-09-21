import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class UsersComponent implements OnInit {
  isLoading = true;
  users: Array<{ id: number; name: string; email: string }> = [];
  error: string | null = null;

  constructor() {
    // Initial state before client-side rendering
    console.log('Component constructed - Client-side only');
  }

  ngOnInit() {
    // Simulate API call in client-side rendering
    setTimeout(() => {
      try {
        this.users = [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
          { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
        ];
        this.isLoading = false;
      } catch (e) {
        this.error = 'Failed to load users';
        this.isLoading = false;
      }
    }, 1000); // Simulate network delay
  }

  removeUser(id: number) {
    this.users = this.users.filter(user => user.id !== id);
  }
}