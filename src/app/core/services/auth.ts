import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

export interface User {
  email: string;
  role: 'Admin' | 'Viewer';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Mock Database of Users
  private mockUsers: User[] = [
    { email: 'admin@zorvyn.com', role: 'Admin' },
    { email: 'viewer@zorvyn.com', role: 'Viewer' }
  ];

  // 1. Tracks the actual logged-in user
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  // 2. Tracks the role currently being displayed in the UI
  private activeRoleSubject = new BehaviorSubject<'Admin' | 'Viewer' | null>(null);
  activeRole$ = this.activeRoleSubject.asObservable();

  constructor(private router: Router) {}

  // Getters for synchronous checks (useful for Guards)
  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get activeRole(): 'Admin' | 'Viewer' | null {
    return this.activeRoleSubject.value;
  }

  // Login Function
  login(email: string) {
    const user = this.mockUsers.find(u => u.email === email);
    if (user) {
      this.currentUserSubject.next(user);
      this.activeRoleSubject.next(user.role); // Default view is their actual role
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false; // Login failed
  }

  // Logout Function
  logout() {
    this.currentUserSubject.next(null);
    this.activeRoleSubject.next(null);
    this.router.navigate(['/login']);
  }

  // The "View As" feature (ONLY Admins can trigger this)
  toggleRole() {
    if (this.currentUser?.role === 'Admin') {
      const newRole = this.activeRole === 'Admin' ? 'Viewer' : 'Admin';
      this.activeRoleSubject.next(newRole);
    }
  }
}
