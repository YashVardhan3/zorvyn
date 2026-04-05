import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Needed for ngModel
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], // Bring in FormsModule to read the input
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 class="text-2xl font-bold text-center text-blue-600 mb-2">Zorvyn Finance</h2>
        <p class="text-center text-gray-500 mb-8">Sign in to your account</p>

        @if (showError) {
          <div class="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">
            Invalid credentials. Use admin&#64;zorvyn.com or viewer&#64;zorvyn.com
          </div>
        }

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" [(ngModel)]="email"
                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                   placeholder="admin@zorvyn.com">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value="password123" disabled
                   class="w-full px-4 py-2 border border-gray-200 bg-gray-50 text-gray-400 rounded-lg cursor-not-allowed">
            <p class="text-xs text-gray-400 mt-1">Password is pre-filled for this demo. For viewer role use email: viewer@zorvyn.com</p>
          </div>

          <button (click)="handleLogin()"
                  class="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 active:scale-95 transition-all">
            Sign In
          </button>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = 'admin@zorvyn.com'; // Default value to save typing
  showError = false;
  private authService = inject(AuthService);

  handleLogin() {
    const success = this.authService.login(this.email);
    if (!success) {
      this.showError = true;
    }
  }
}
