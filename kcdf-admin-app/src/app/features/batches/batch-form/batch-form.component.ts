import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { forkJoin } from 'rxjs';
import { BatchService } from '../../../core/services/batch.service';
import { ProgramService } from '../../../core/services/program.service';
import { TrainerService } from '../../../core/services/trainer.service';
import { BatchScheduleType, CreateBatchRequest, Program, Trainer } from '../../../core/models';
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
  }, { validators: batchScheduleValidator });

  ngOnInit(): void {
    const preselected = Number(this.route.snapshot.queryParamMap.get('program_id'));
    if (preselected > 0) {
      this.form.controls.program_id.setValue(preselected);
      this.form.controls.program_id.disable();
    }
    forkJoin({
      programs: preselected > 0
        ? this.programService.get(preselected)
        : this.programService.list({ per_page: 100 }),
      trainers: this.trainerService.list({ per_page: 100, status: 'active' }),
    }).subscribe({
      next: ({ programs, trainers }) => {
        this.programs.set(Array.isArray(programs.data) ? programs.data : [programs.data]);
        this.trainers.set(trainers.data);
      },
      error: () => this.toast.show('Could not load the course or trainers.', { variant: 'error' }),
    });
  }

  fieldError(field: string): string | null {
    const msgs = this.serverErrors()[field];
    return msgs?.length ? msgs[0] : null;
  }

  save(): void {
    this.serverErrors.set({});
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const val = this.form.getRawValue();
    if (val.program_id === null || val.trainer_id === null) return;
    this.saving = true;
    const request: CreateBatchRequest = {
      batch_name: val.batch_name.trim(),
      program_id: val.program_id,
      trainer_id: val.trainer_id,
      schedule_type: val.schedule_type,
      capacity: val.capacity ?? undefined,
      start_date: val.start_date || undefined,
      end_date: val.end_date || undefined,
      schedule_days: val.schedule_days?.trim() || undefined,
      start_time: val.start_time || undefined,
      end_time: val.end_time || undefined,
    };
    this.batchService.create(request).subscribe({
      next: (res) => {
        this.toast.show('Batch created', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
        this.router.navigate(this.form.controls.program_id.disabled ? ['/programs', val.program_id] : ['/batches', res.data.id]);
      },
      error: (err) => {
        this.saving = false;
        const details = err?.error?.error?.details;
        if (details && typeof details === 'object') {
          this.serverErrors.set(details as Record<string, string[]>);
        }
        const firstDetail = details && typeof details === 'object'
          ? Object.values(details).flat().find((msg): msg is string => typeof msg === 'string')
          : null;
        this.toast.show(firstDetail ?? err?.error?.error?.message ?? 'Error creating batch', { variant: 'error', durationMs: 5000, actionLabel: 'Close' });
      }
    });
  }
}
