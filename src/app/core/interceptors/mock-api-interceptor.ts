import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';
import { environment } from '../../../environments/environment.development';



let mockDatabase = [
  { id: 'tx-1', date: '2026-08-01', amount: 210000, category: 'Bonus', type: 'Income', description: 'Joining Bonus' },
  { id: 'tx-2', date: '2026-08-31', amount: 75000, category: 'Salary', type: 'Income', description: 'Monthly Salary' },
  { id: 'tx-3', date: '2026-09-05', amount: 45000, category: 'Electronics', type: 'Expense', description: 'Camera Equipment' },
];

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith(environment.apiUrl)) {

    if (req.method==='GET'&& req.url.endsWith('/transactions')) {
      return of(new HttpResponse({status:200, body: mockDatabase})).pipe(delay(500));
    }

    if (req.method==='POST' && req.url.endsWith('/transactions')) {
      const newTx = { ...req.body as any, id: 'tx-'+Math.random().toString(36).substring(2,9)};
      mockDatabase = [newTx, ...mockDatabase];
      return of(new HttpResponse({status:201, body:newTx})).pipe(delay(500));
    }
  }

  return next(req);
};
