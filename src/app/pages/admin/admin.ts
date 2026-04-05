import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Finance } from '../../core/services/finance'; // Adjust path if needed

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule], // Required for the form to work
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  private financeService = inject(Finance);
  private router = inject(Router);

  // Form State
  formData = {
    date: new Date().toISOString().split('T')[0], // Today's date default
    amount: null,
    category: '',
    type: 'Expense' as 'Income' | 'Expense',
    description: ''
  };

  onSubmit() {
    if (!this.formData.amount || !this.formData.category) return;

    // Send the data to our service
    this.financeService.addTransaction({
      date: this.formData.date,
      amount: Number(this.formData.amount),
      category: this.formData.category,
      type: this.formData.type,
      description: this.formData.description
    });

    // Navigate back to dashboard to see the live update!
    this.router.navigate(['/dashboard']);
  }
}
