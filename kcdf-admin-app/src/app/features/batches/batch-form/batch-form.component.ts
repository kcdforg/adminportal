import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { LoadingOverlayComponent } from '../../../shared/components/loading-overlay/loading-overlay.component';
import { BatchService } from '../../../core/services/batch.service';
import { ProgramService } from '../../../core/services/program.service';
import { TrainerService } from '../../../core/services/trainer.service';
import { BatchScheduleType, BatchStatus, CreateBatchRequest, Program, Trainer } from '../../../core/models';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

function batchScheduleValidator(control: AbstractControl): ValidationErrors | null {
  const startDate = String(control.get('start_date')?.value ?? '').trim();
  const endDate = String(control.get('end_date')?.value ?? '').trim();
  const startTime = String(control.get('start_time')?.value ?? '').trim();
  const endTime = String(control.get('end_time')?.value ?? '').trim();
  const errors: ValidationErrors = {};

  if (startDate && endDate && endDate < startDate) {
    errors['endDateBeforeStart'] = 'End date must be on or after start date.';
  }
  if ((startTime && !endTime) || (!startTime && endTime)) {
    errors['incompleteTimeRange'] = 'Both start time and end time are required when setting a time.';
  } else if (startTime && endTime && endTime <= startTime) {
    errors['endTimeBeforeStart'] = 'End time must be after start time.';
  }
  return Object.keys(errors).length > 0 ? errors : null;
}

@Component({
  selector: 'app-batch-form',
  standalone: true,
  imports: [
    CommonModule, RouterModule, ReactiveFormsModule,
    AppIconComponent,
    PageHeaderComponent,
    LoadingOverlayComponent,
  ],
  templateUrl: './batch-form.component.html',
  styleUrl: './batch-form.component.scss'
})
export class BatchFormComponent implements OnInit {
  private readonly batchService = inject(BatchService);
  private readonly programService = inject(ProgramService);
  private readonly trainerService = inject(TrainerService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly isEdit = signal(false);
  readonly batchId = signal<number | null>(null);
  readonly programs = signal<Program[]>([]);
  readonly trainers = signal<Trainer[]>([]);
  readonly serverErrors = signal<Record<string, string[]>>({});
  saving = false;

  readonly form = new FormGroup({
    batch_name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    program_id: new FormControl<number | null>(null, [Validators.required]),
    trainer_id: new FormControl<number | null>(null, [Validators.required]),
    schedule_type: new FormControl<BatchScheduleType>('flexible', { nonNullable: true }),
    capacity: new FormControl<number | null>(20, [Validators.min(1)]),
    start_date: new FormControl(''),
    end_date: new FormControl(''),
    start_time: new FormControl(''),
    end_time: new FormControl(''),
    schedule_days: new FormControl(''),
    status: new FormControl<BatchStatus>('upcoming', { nonNullable: true }),
  }, { validators: batchScheduleValidator });

  ngOnInit(): void {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));
    const editing = Number.isInteger(idParam) && idParam > 0;
    this.isEdit.set(editing);
    this.batchId.set(editing ? idParam : null);

    const preselected = !editing ? Number(this.route.snapshot.queryParamMap.get('program_id')) : 0;
    if (preselected > 0) {
      this.form.controls.program_id.setValue(preselected);
      this.form.controls.program_id.disable();
    }
    if (editing) {
      this.form.controls.program_id.disable();
    }

    this.loading.set(true);
    forkJoin({
      programs: preselected > 0
        ? this.programService.get(preselected)
        : this.programService.list({ per_page: 100 }),
      trainers: this.trainerService.list({ per_page: 100, status: 'active' }),
      batch: editing ? this.batchService.get(idParam) : of(null),
    }).subscribe({
      next: ({ programs, trainers, batch }) => {
        const programList = Array.isArray(programs.data) ? [...programs.data] : [programs.data];
        if (batch?.data?.program && !programList.some(p => p.id === batch.data.program_id)) {
          programList.unshift(batch.data.program);
        }
        this.programs.set(programList);

        const trainerList = [...trainers.data];
        if (batch?.data?.trainer && !trainerList.some(t => t.id === batch.data.trainer_id)) {
          trainerList.unshift(batch.data.trainer);
        }
        this.trainers.set(trainerList);

        if (batch?.data) {
          const b = batch.data;
          this.form.patchValue({
            batch_name: b.batch_name,
            program_id: b.program_id,
            trainer_id: b.trainer_id,
            schedule_type: b.schedule_type ?? 'flexible',
            capacity: b.capacity ?? null,
            start_date: b.start_date ?? '',
            end_date: b.end_date ?? '',
            start_time: b.start_time ? b.start_time.slice(0, 5) : '',
            end_time: b.end_time ? b.end_time.slice(0, 5) : '',
            schedule_days: b.schedule_days ?? '',
            status: b.status ?? 'upcoming',
          });
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show(
          editing ? 'Could not load batch details.' : 'Could not load the course or trainers.',
          { variant: 'error' }
        );
      },
    });
  }

  fieldError(field: string): string | null {
    const msgs = this.serverErrors()[field];
    return msgs?.length ? msgs[0] : null;
  }

  cancelRoute(): (string | number)[] {
    const id = this.batchId();
    return id ? ['/batches', id] : ['/batches'];
  }

  save(): void {
    this.serverErrors.set({});
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const val = this.form.getRawValue();
    if (val.trainer_id === null || (!this.isEdit() && val.program_id === null)) return;

    this.saving = true;
    const startTime = val.start_time ? val.start_time.slice(0, 5) : null;
    const endTime = val.end_time ? val.end_time.slice(0, 5) : null;

    if (this.isEdit() && this.batchId()) {
      const id = this.batchId()!;
      this.batchService.update(id, {
        batch_name: val.batch_name.trim(),
        trainer_id: val.trainer_id,
        schedule_type: val.schedule_type,
        capacity: val.capacity ?? null,
        start_date: val.start_date || null,
        end_date: val.end_date || null,
        schedule_days: val.schedule_days?.trim() || null,
        start_time: startTime,
        end_time: endTime,
        status: val.status,
      }).subscribe({
        next: () => {
          this.saving = false;
          this.toast.show('Batch updated', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
          this.router.navigate(['/batches', id]);
        },
        error: (err) => this.handleSaveError(err, 'Error updating batch'),
      });
      return;
    }

    const request: CreateBatchRequest = {
      batch_name: val.batch_name.trim(),
      program_id: val.program_id!,
      trainer_id: val.trainer_id,
      schedule_type: val.schedule_type,
      capacity: val.capacity ?? undefined,
      start_date: val.start_date || undefined,
      end_date: val.end_date || undefined,
      schedule_days: val.schedule_days?.trim() || undefined,
      start_time: startTime ?? undefined,
      end_time: endTime ?? undefined,
    };
    this.batchService.create(request).subscribe({
      next: (res) => {
        this.toast.show('Batch created', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
        this.router.navigate(this.form.controls.program_id.disabled ? ['/programs', val.program_id] : ['/batches', res.data.id]);
      },
      error: (err) => this.handleSaveError(err, 'Error creating batch'),
    });
  }

  private handleSaveError(err: { error?: { error?: { details?: unknown; message?: string } } }, fallbackMessage: string): void {
    this.saving = false;
    const details = err?.error?.error?.details;
    if (details && typeof details === 'object') {
      this.serverErrors.set(details as Record<string, string[]>);
    }
    const firstDetail = details && typeof details === 'object'
      ? Object.values(details).flat().find((msg): msg is string => typeof msg === 'string')
      : null;
    this.toast.show(firstDetail ?? err?.error?.error?.message ?? fallbackMessage, { variant: 'error', durationMs: 5000, actionLabel: 'Close' });
  }
}
