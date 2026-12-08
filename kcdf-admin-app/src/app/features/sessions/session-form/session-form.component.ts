import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TAILWIND_DIALOG_DATA, TAILWIND_DIALOG_REF, TailwindDialogRef } from '../../../shared/components/modal/tailwind-dialog.service';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { SessionService } from '../../../core/services/session.service';
import { Session, SessionStatus, SessionType } from '../../../core/models';

interface SessionFormData {
  batch_id: number;
  session?: Session;
}

function toMinutes(time?: string | null): number | null {
  if (!time) return null;
  const match = /^(\d{2}):(\d{2})/.exec(time);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function deriveDurationHours(session?: Session): number | null {
  if (session?.duration_hours != null) return session.duration_hours;
  const start = toMinutes(session?.start_time);
  const end = toMinutes(session?.end_time);
  if (start === null || end === null || end <= start) return null;
  return Math.round(((end - start) / 60) * 100) / 100;
}

@Component({
  selector: 'app-session-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './session-form.component.html',
  styleUrl: './session-form.component.scss'
})
export class SessionFormComponent {
  readonly data: SessionFormData = inject(TAILWIND_DIALOG_DATA) as SessionFormData;
  private readonly sessionService = inject(SessionService);
  readonly dialogRef = inject(TAILWIND_DIALOG_REF) as TailwindDialogRef<boolean>;
  private readonly toast = inject(ToastService);
  readonly serverErrors = signal<Record<string, string[]>>({});
  saving = false;

  readonly form = new FormGroup({
    session_date: new FormControl(this.data.session?.session_date ?? '', { nonNullable: true, validators: [Validators.required] }),
    start_time: new FormControl(this.data.session?.start_time?.slice(0, 5) ?? '', { nonNullable: true, validators: [Validators.required] }),
    duration_hours: new FormControl<number | null>(deriveDurationHours(this.data.session), [
      Validators.min(0.01),
      Validators.max(24),
      Validators.pattern(/^\d+(?:\.\d{1,2})?$/),
    ]),
    session_type: new FormControl<SessionType>(this.data.session?.session_type ?? 'regular', { nonNullable: true }),
    title: new FormControl(this.data.session?.session_title ?? ''),
    topics_covered: new FormControl(this.data.session?.topics_covered ?? ''),
    homework: new FormControl(this.data.session?.homework ?? ''),
    notes: new FormControl(this.data.session?.notes ?? ''),
    status: new FormControl<SessionStatus>(this.data.session?.status ?? 'scheduled', { nonNullable: true }),
  });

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
    this.saving = true;
    const { title, duration_hours, ...values } = this.form.getRawValue();
    const payload = {
      ...values,
      duration_hours: duration_hours ?? null,
      session_title: title || undefined,
      topics_covered: values.topics_covered || undefined,
      homework: values.homework || undefined,
      notes: values.notes || undefined,
    };
    const obs = this.data.session
      ? this.sessionService.update(this.data.session.id, payload)
      : this.sessionService.create({ ...payload, batch_id: this.data.batch_id });

    obs.subscribe({
      next: () => {
        this.toast.show('Session saved', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
        this.dialogRef.close(true);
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
        this.toast.show(firstDetail ?? err?.error?.error?.message ?? 'Error', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      }
    });
  }
}
