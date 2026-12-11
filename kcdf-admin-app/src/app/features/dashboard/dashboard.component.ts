import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiListResponse } from '../../core/models';
import { FamilyService } from '../../core/services/family.service';
import { BatchService } from '../../core/services/batch.service';
import { PaymentService } from '../../core/services/payment.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LoadingOverlayComponent } from '../../shared/components/loading-overlay/loading-overlay.component';
import { AppIconComponent } from '../../shared/components/icon/app-icon.component';
import { ToastService } from '../../shared/components/toast/toast.service';

interface StatCard {
  label: string;
  value: string | number;
  icon: string;
  badgeClass: string;
  route: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    AppIconComponent,
    PageHeaderComponent,
    LoadingOverlayComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly familyService = inject(FamilyService);
  private readonly batchService = inject(BatchService);
  private readonly paymentService = inject(PaymentService);
  private readonly notificationService = inject(NotificationService);
  private readonly toastService = inject(ToastService);

  readonly loading = signal(true);
  readonly stats = signal<StatCard[]>([
    { label: 'Total Families', value: '—', icon: 'family_restroom', badgeClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300', route: '/families' },
    { label: 'Active Batches', value: '—', icon: 'groups', badgeClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300', route: '/batches' },
    { label: 'Pending Payments', value: '—', icon: 'payments', badgeClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300', route: '/payments' },
    { label: 'Notifications Sent', value: '—', icon: 'notifications', badgeClass: 'bg-purple-50 text-purple-600 dark:bg-purple-950/70 dark:text-purple-300', route: '/notifications' },
  ]);

  readonly quickNav = [
    { label: 'Members', icon: 'people', iconClass: 'text-indigo-600 dark:text-indigo-400', bgClass: 'bg-indigo-50 dark:bg-indigo-950/60', route: '/members' },
    { label: 'Families', icon: 'family_restroom', iconClass: 'text-blue-600 dark:text-blue-400', bgClass: 'bg-blue-50 dark:bg-blue-950/60', route: '/families' },
    { label: 'Batches', icon: 'groups', iconClass: 'text-emerald-600 dark:text-emerald-400', bgClass: 'bg-emerald-50 dark:bg-emerald-950/60', route: '/batches' },
    { label: 'Enrollments', icon: 'assignment', iconClass: 'text-sky-600 dark:text-sky-400', bgClass: 'bg-sky-50 dark:bg-sky-950/60', route: '/enrollments' },
    { label: 'Payments', icon: 'payments', iconClass: 'text-amber-600 dark:text-amber-400', bgClass: 'bg-amber-50 dark:bg-amber-950/60', route: '/payments' },
    { label: 'Reports', icon: 'bar_chart', iconClass: 'text-purple-600 dark:text-purple-400', bgClass: 'bg-purple-50 dark:bg-purple-950/60', route: '/reports/attendance' },
  ];

  ngOnInit(): void {
    forkJoin({
      families: this.familyService.list({ per_page: 1 }).pipe(catchError(() => of(null))),
      batches: this.batchService.list({ status: 'active', per_page: 1 }).pipe(catchError(() => of(null))),
      payments: this.paymentService.list({ status: 'pending', per_page: 1 }).pipe(catchError(() => of(null))),
      notifications: this.notificationService.list({ per_page: 1 }).pipe(catchError(() => of(null))),
    }).subscribe({
      next: ({ families, batches, payments, notifications }) => {
        const totals = {
          families: this.readTotal(families),
          batches: this.readTotal(batches),
          payments: this.readTotal(payments),
          notifications: this.readTotal(notifications),
        };

        this.stats.set([
          { label: 'Total Families', value: totals.families ?? '—', icon: 'family_restroom', badgeClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300', route: '/families' },
          { label: 'Active Batches', value: totals.batches ?? '—', icon: 'groups', badgeClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300', route: '/batches' },
          { label: 'Pending Payments', value: totals.payments ?? '—', icon: 'payments', badgeClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300', route: '/payments' },
          { label: 'Notifications Sent', value: totals.notifications ?? '—', icon: 'notifications', badgeClass: 'bg-purple-50 text-purple-600 dark:bg-purple-950/70 dark:text-purple-300', route: '/notifications' },
        ]);

        const requiredMissing = (['families', 'batches', 'payments'] as const)
          .filter(key => totals[key] === null);

        if (requiredMissing.length && (families !== null || batches !== null || payments !== null)) {
          this.toastService.show(
            `Could not load dashboard totals for ${requiredMissing.join(', ')}.`,
            { variant: 'warning', durationMs: 5000, actionLabel: 'Close' }
          );
        }

        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  private readTotal<T>(response: ApiListResponse<T> | null | undefined): number | null {
    if (typeof response?.meta?.total === 'number' && Number.isFinite(response.meta.total)) {
      return response.meta.total;
    }

    return null;
  }
}
