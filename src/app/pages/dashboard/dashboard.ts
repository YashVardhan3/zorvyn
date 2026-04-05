import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts'; // Import charting directive
import { map, Observable } from 'rxjs';
import { Finance, Transaction } from '../../core/services/finance';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Add BaseChartDirective to imports!
  imports: [AsyncPipe, CurrencyPipe, DatePipe, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private financeService = inject(Finance);

  // Core State
  transactions$ = this.financeService.transactions$;
  totalIncome$ = this.financeService.totalIncome$;
  totalExpense$ = this.financeService.totalExpense$;
  totalBalance$ = this.financeService.totalBalance$;

  // Chart Data Observables
  lineChartData$!: Observable<ChartConfiguration['data']>;
  doughnutChartData$!: Observable<ChartConfiguration['data']>;

  // Chart Options (Keeps them responsive and hides ugly legends)
  lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  };

  doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'right' } }
  };

  ngOnInit() {
    this.financeService.loadTransactions().subscribe();

    // 1. LIVE DOUGHNUT CHART (Categorical Breakdown of Expenses)
    this.doughnutChartData$ = this.transactions$.pipe(
      map((transactions: Transaction[]) => {
        const expenses = transactions.filter(t => t.type === 'Expense');
        const categoryTotals: Record<string, number> = {};

        // Group expenses by category
        expenses.forEach(t => {
          categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        });

        return {
          labels: Object.keys(categoryTotals),
          datasets: [{
            data: Object.values(categoryTotals),
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981', '#6366f1', '#8b5cf6']
          }]
        };
      })
    );

    // 2. LIVE LINE CHART (Time-based Balance Trend)
    this.lineChartData$ = this.transactions$.pipe(
      map((transactions: Transaction[]) => {
        // Sort transactions by date (oldest to newest)
        const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        let runningBalance = 0;
        const dates: string[] = [];
        const balances: number[] = [];

        sorted.forEach(t => {
          runningBalance += (t.type === 'Income' ? t.amount : -t.amount);
          dates.push(t.date);
          balances.push(runningBalance);
        });

        return {
          labels: dates,
          datasets: [{
            data: balances,
            label: 'Balance',
            borderColor: '#2563eb', // Blue line
            backgroundColor: 'rgba(37, 99, 235, 0.1)', // Light blue fill
            fill: true,
            tension: 0.4 // Makes the line curved instead of jagged
          }]
        };
      })
    );
  }
}
