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
      <a routerLink="/programs" class="inline-flex min-h-10 items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">Back</a>
      <a *ngIf="program()" routerLink="/batches/new" [queryParams]="{ program_id: program()!.id }" class="inline-flex min-h-10 items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
        <app-icon name="add" class="h-6 w-6"></app-icon> Create Batch
      </a>
    </app-page-header>
    <section *ngIf="program()" class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
      <p class="mb-4 text-sm text-gray-600 dark:text-gray-300">{{ program()?.description || 'No description' }}</p>
      <h2 class="mb-3 text-base font-semibold text-gray-900 dark:text-gray-100">Batches ({{ batches().length }})</h2>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[720px] text-sm">
          <thead>
            <tr class="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:bg-gray-800/60 dark:text-gray-300">
              <th scope="col" class="px-4 py-3">Batch</th>
              <th scope="col" class="px-4 py-3">Schedule</th>
              <th scope="col" class="px-4 py-3">Dates</th>
              <th scope="col" class="px-4 py-3">Trainer</th>
              <th scope="col" class="px-4 py-3">Enrolled</th>
              <th scope="col" class="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr *ngFor="let b of batches()" class="text-gray-700 dark:text-gray-200">
              <td class="px-4 py-3"><a [routerLink]="['/batches', b.id]" class="font-medium text-indigo-700 hover:underline dark:text-indigo-300">{{ b.batch_name }}</a></td>
              <td class="px-4 py-3">{{ b.schedule_days || (b.schedule_type === 'fixed' ? 'Fixed' : 'Flexible') }}{{ b.start_time ? ' ' + b.start_time : '' }}{{ b.end_time ? ' - ' + b.end_time : '' }}</td>
              <td class="px-4 py-3">{{ b.start_date ? (b.start_date | date:'dd MMM yyyy') : '—' }}{{ b.end_date ? ' - ' + (b.end_date | date:'dd MMM yyyy') : '' }}</td>
              <td class="px-4 py-3">{{ b.trainer?.profile?.first_name ?? '—' }}</td>
              <td class="px-4 py-3">{{ b.enrolled_count ?? 0 }} / {{ b.capacity ?? '—' }}</td>
              <td class="px-4 py-3"><app-status-badge [status]="b.status"></app-status-badge></td>
            </tr>
            <tr *ngIf="batches().length === 0">
              <td colspan="6" class="px-4 py-12 text-center text-sm text-gray-500 dark:text-gray-400">No batches yet. Use Create Batch to add one.</td>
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
