import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { forkJoin } from 'rxjs';
import { BatchService } from '../../../core/services/batch.service';
import { ProgramService } from '../../../core/services/program.service';
import { TrainerService } from '../../../core/services/trainer.service';
import { CreateBatchRequest, Program, Trainer } from '../../../core/models';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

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
  saving = false;

  readonly form = new FormGroup({
    batch_name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    program_id: new FormControl<number | null>(null, [Validators.required]),
    trainer_id: new FormControl<number | null>(null, [Validators.required]),
    capacity: new FormControl(20, { nonNullable: true }),
    start_date: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    end_date: new FormControl(''),
    start_time: new FormControl(''),
    end_time: new FormControl(''),
    schedule_days: new FormControl(''),
  });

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

  save(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const val = this.form.getRawValue();
    if (val.program_id === null || val.trainer_id === null) return;
    this.saving = true;
    const request: CreateBatchRequest = {
      ...val,
      program_id: val.program_id,
      trainer_id: val.trainer_id,
      end_date: val.end_date || undefined,
      schedule_days: val.schedule_days || undefined,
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
        this.toast.show(err?.error?.error?.message ?? 'Error creating batch', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      }
    });
  }
}
