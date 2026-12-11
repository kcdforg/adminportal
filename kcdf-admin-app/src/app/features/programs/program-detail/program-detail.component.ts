import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { BatchService } from '../../../core/services/batch.service';
import { ProgramService } from '../../../core/services/program.service';
import { Batch, Program } from '../../../core/models';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingOverlayComponent } from '../../../shared/components/loading-overlay/loading-overlay.component';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-program-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, StatusBadgeComponent, PageHeaderComponent, LoadingOverlayComponent, AppIconComponent],
  template: `
    <app-loading-overlay [loading]="loading()"></app-loading-overlay>
    <app-page-header [title]="program()?.name ?? 'Course'" subtitle="Course Detail">
      <a routerLink="/programs" class="admin-btn-secondary">
        <app-icon name="arrow_back" aria-hidden="true" class="h-4 w-4"></app-icon>
        <span>Back</span>
      </a>
      <a *ngIf="program()" routerLink="/batches/new" [queryParams]="{ program_id: program()!.id }" class="admin-btn-primary">
        <app-icon name="add" aria-hidden="true" class="h-4 w-4"></app-icon>
        <span>Create Batch</span>
      </a>
    </app-page-header>
    <section *ngIf="program()" class="admin-card p-5 sm:p-6">
      <p class="mb-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">{{ program()?.description || 'No description' }}</p>
      <h2 class="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">Batches ({{ batches().length }})</h2>
      <div class="overflow-x-auto rounded-lg border border-slate-200/80 dark:border-slate-800">
        <table class="admin-table min-w-[720px]">
          <thead class="admin-thead">
            <tr>
              <th scope="col" class="admin-th">Batch</th>
              <th scope="col" class="admin-th">Schedule</th>
              <th scope="col" class="admin-th">Dates</th>
              <th scope="col" class="admin-th">Trainer</th>
              <th scope="col" class="admin-th text-right">Enrolled</th>
              <th scope="col" class="admin-th">Status</th>
              <th scope="col" class="admin-th text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="admin-tbody">
            <tr *ngFor="let b of batches()" class="admin-tr-clickable" [routerLink]="['/batches', b.id]">
              <td class="admin-td font-medium text-indigo-700 dark:text-indigo-300">{{ b.batch_name }}</td>
              <td class="admin-td">{{ b.schedule_days || (b.schedule_type === 'fixed' ? 'Fixed' : 'Flexible') }}{{ b.start_time ? ' ' + b.start_time : '' }}{{ b.end_time ? ' - ' + b.end_time : '' }}</td>
              <td class="admin-td whitespace-nowrap tabular-nums">{{ b.start_date ? (b.start_date | date:'dd MMM yyyy') : '—' }}{{ b.end_date ? ' - ' + (b.end_date | date:'dd MMM yyyy') : '' }}</td>
              <td class="admin-td">{{ b.trainer?.profile?.first_name ?? '—' }}</td>
              <td class="admin-td text-right tabular-nums">{{ b.enrolled_count ?? 0 }} / {{ b.capacity ?? '—' }}</td>
              <td class="admin-td"><app-status-badge [status]="b.status"></app-status-badge></td>
              <td class="admin-td text-right whitespace-nowrap">
                <div class="inline-flex items-center justify-end gap-1">
                  <button type="button" [routerLink]="['/batches', b.id]" (click)="$event.stopPropagation()" aria-label="View batch" class="admin-btn-icon">
                    <app-icon name="visibility" aria-hidden="true" class="h-4.5 w-4.5"></app-icon>
                  </button>
                  <button type="button" [routerLink]="['/batches', b.id, 'edit']" (click)="$event.stopPropagation()" aria-label="Edit batch" class="admin-btn-icon">
                    <app-icon name="edit" aria-hidden="true" class="h-4.5 w-4.5"></app-icon>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="batches().length === 0">
              <td colspan="7" class="px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">No batches yet. Use Create Batch to add one.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class ProgramDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly programService = inject(ProgramService);
  private readonly batchService = inject(BatchService);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly program = signal<Program | null>(null);
  readonly batches = signal<Batch[]>([]);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    forkJoin({
      program: this.programService.get(id),
      batches: this.batchService.listAll({ program_id: id }),
    }).subscribe({
      next: ({ program, batches }) => {
        this.program.set(program.data);
        this.batches.set(batches);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show('Could not load course details.', { variant: 'error' });
      },
    });
  }
}
