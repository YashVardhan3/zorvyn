import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { AuthService } from '../../../app/core/services/auth';
// 1. Import Observable from rxjs
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css',
})
export class DashboardLayout {
  authService = inject(AuthService);

  // 2. Explicitly tell TypeScript this is an Observable of a string!
  role$: Observable<string> = this.authService.activeRole$ as Observable<string>;

  toggleUserRole() {
    this.authService.toggleRole();
  }
}
