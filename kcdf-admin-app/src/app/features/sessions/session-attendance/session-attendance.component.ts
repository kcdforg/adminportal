import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { AttendanceService, AttendanceRecord } from '../../../core/services/attendance.service';
import { SessionService } from '../../../core/services/session.service';
import { Session, AttendanceStatus } from '../../../core/models';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingOverlayComponent } from '../../../shared/components/loading-overlay/loading-overlay.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { TailwindDialogService } from '../../../shared/components/modal/tailwind-dialog.service';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

interface AttendanceRow {
  member_id: number;
  name: string;
  email: string | null;
  status: AttendanceStatus | '';
  notes: string;
  initialStatus: AttendanceStatus | '';
  initialNotes: string;
  recorded: boolean;
}

interface StatusOption {
  value: AttendanceStatus;
  label: string;
  activeClass: string;
  inactiveClass: string;
}

const STATUS_OPTIONS: readonly StatusOption[] = [
  {
    value: 'present',
    label: 'Present',
    activeClass: 'border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-600',
    inactiveClass: 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300',
  },
  {
    value: 'late',
    label: 'Late',
    activeClass: 'border-amber-500 bg-amber-500 text-white shadow-sm dark:border-amber-500 dark:bg-amber-500',
    inactiveClass: 'border-gray-200 bg-white text-gray-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-amber-700 dark:hover:bg-amber-950/40 dark:hover:text-amber-300',
  },
  {
    value: 'absent',
    label: 'Absent',
    activeClass: 'border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-500 dark:bg-rose-600',
    inactiveClass: 'border-gray-200 bg-white text-gray-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-rose-700 dark:hover:bg-rose-950/40 dark:hover:text-rose-300',
  },
  {
    value: 'excused',
    label: 'Excused',
    activeClass: 'border-purple-600 bg-purple-600 text-white shadow-sm dark:border-purple-500 dark:bg-purple-600',
    inactiveClass: 'border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-purple-700 dark:hover:bg-purple-950/40 dark:hover:text-purple-300',
  },
];

@Component({
  selector: 'app-session-attendance',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    AppIconComponent,
    PageHeaderComponent, LoadingOverlayComponent, StatusBadgeComponent,
  ],
  templateUrl: './session-attendance.component.html',
  styleUrl: './session-attendance.component.scss'
})
export class SessionAttendanceComponent implements OnInit {
  private readonly attendanceService = inject(AttendanceService);
  private readonly sessionService = inject(SessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dialog = inject(TailwindDialogService);
  private readonly toast = inject(ToastService);

  readonly statusOptions = STATUS_OPTIONS;
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly locking = signal(false);
  readonly searchQuery = signal('');
  readonly session = signal<Session | null>(null);
  readonly rows = signal<AttendanceRow[]>([]);
  readonly sessionDate = computed(() => this.session()?.session_date ?? '');

  readonly filteredRows = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const list = this.rows();
    if (!query) return list;
    return list.filter((r) =>
      r.name.toLowerCase().includes(query) || (r.email?.toLowerCase().includes(query) ?? false)
    );
  });

  readonly summary = computed(() => {
    const list = this.rows();
    let present = 0;
    let late = 0;
    let absent = 0;
    let excused = 0;
    let unmarked = 0;
    for (const r of list) {
      if (r.status === 'present') present++;
      else if (r.status === 'late') late++;
      else if (r.status === 'absent') absent++;
      else if (r.status === 'excused') excused++;
      else unmarked++;
    }
    return { total: list.length, present, late, absent, excused, unmarked, marked: list.length - unmarked };
  });

  readonly dirtyCount = computed(() =>
    this.rows().filter((r) => r.status !== r.initialStatus || r.notes !== r.initialNotes).length
  );

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    forkJoin({
      session: this.sessionService.get(id),
      attendance: this.attendanceService.getBySession(id),
    }).subscribe({
      next: ({ session, attendance }) => {
        this.session.set(session.data);
        this.rows.set(attendance.data.map(a => {
          const status = a.status ?? '';
          const notes = a.notes ?? '';
          return {
            member_id: a.member_id,
            name: a.member ? `${a.member.first_name} ${a.member.last_name}` : `Member #${a.member_id}`,
            email: a.member?.email ?? null,
            status,
            notes,
            initialStatus: status,
            initialNotes: notes,
            recorded: a.recorded,
          };
        }));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show('Unable to load session attendance', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      }
    });
  }

  setStatus(memberId: number, status: AttendanceStatus): void {
    if (this.session()?.attendance_locked) return;
    this.rows.update((list) =>
      list.map((row) => {
        if (row.member_id !== memberId) return row;
        const nextStatus: AttendanceStatus | '' = !row.recorded && row.status === status ? '' : status;
        return { ...row, status: nextStatus };
      })
    );
  }

  setNotes(memberId: number, notes: string): void {
    if (this.session()?.attendance_locked) return;
    this.rows.update((list) =>
      list.map((row) => (row.member_id === memberId ? { ...row, notes } : row))
    );
  }

  markAll(status: AttendanceStatus): void {
    if (this.session()?.attendance_locked) return;
    const visibleIds = new Set(this.filteredRows().map((r) => r.member_id));
    this.rows.update((list) =>
      list.map((row) => (visibleIds.has(row.member_id) ? { ...row, status } : row))
    );
  }

  markUnmarkedAs(status: AttendanceStatus): void {
    if (this.session()?.attendance_locked) return;
    const visibleIds = new Set(this.filteredRows().map((r) => r.member_id));
    this.rows.update((list) =>
      list.map((row) => (visibleIds.has(row.member_id) && row.status === '' ? { ...row, status } : row))
    );
  }

  isRowDirty(row: AttendanceRow): boolean {
    return row.status !== row.initialStatus || row.notes !== row.initialNotes;
  }

  formatSessionTime(s: Session): string {
    const start = s.start_time ? s.start_time.slice(0, 5) : '';
    const end = s.end_time ? s.end_time.slice(0, 5) : '';
    const hours = s.duration_hours != null ? `${s.duration_hours}h` : '';
    if (!start && !hours) return '—';
    const range = start && end ? `${start} – ${end}` : start;
    if (range && hours) return `${range} (${hours})`;
    return range || hours;
  }

  saveAll(lockAfterSave = false): void {
    const currentSession = this.session();
    if (!currentSession || currentSession.attendance_locked || this.saving()) return;

    const records: AttendanceRecord[] = [];
    for (const row of this.rows()) {
      if (row.status !== '') {
        records.push({
          member_id: row.member_id,
          status: row.status,
          notes: row.notes.trim() || undefined,
        });
      }
    }
    if (records.length === 0) {
      this.toast.show('Select an attendance status for at least one student', { variant: 'error', durationMs: 3000, actionLabel: 'Close' });
      return;
    }

    this.saving.set(true);
    this.attendanceService.save(currentSession.id, records).subscribe({
      next: () => {
        this.rows.update((list) =>
          list.map((row) => (
            row.status !== ''
              ? { ...row, initialStatus: row.status, initialNotes: row.notes, recorded: true }
              : row
          ))
        );
        this.saving.set(false);
        if (lockAfterSave) {
          this.executeLockToggle(true, true);
        } else {
          this.toast.show('Attendance saved', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.show(err?.error?.error?.message ?? 'Error saving attendance', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      }
    });
  }

  lockSession(): void {
    if (this.locking() || this.saving()) return;
    if (this.dirtyCount() > 0) {
      const ref = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
        data: {
          title: 'Save & Lock Attendance',
          message: 'You have unsaved attendance changes. Save changes and lock this class?',
          confirmLabel: 'Save & Lock',
        },
        ariaLabel: 'Confirm saving and locking attendance',
      });
      ref.afterClosed().subscribe((confirmed) => {
        if (confirmed) this.saveAll(true);
      });
      return;
    }
    this.executeLockToggle(true, false);
  }

  unlockSession(): void {
    const current = this.session();
    if (!current || !current.attendance_locked || this.locking()) return;
    const ref = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
      data: {
        title: 'Unlock Attendance',
        message: 'Unlocking allows attendance records for this class to be edited again. Continue?',
        confirmLabel: 'Unlock',
      },
      ariaLabel: 'Confirm unlocking session attendance',
    });
    ref.afterClosed().subscribe((confirmed) => {
      if (confirmed) this.executeLockToggle(false, false);
    });
  }

  private executeLockToggle(lock: boolean, savedFirst: boolean): void {
    const current = this.session();
    if (!current) return;
    this.locking.set(true);
    const req$ = lock ? this.sessionService.lock(current.id) : this.sessionService.unlock(current.id);
    req$.subscribe({
      next: (res) => {
        this.session.set(res.data);
        this.locking.set(false);
        const msg = savedFirst
          ? 'Attendance saved and session locked'
          : (lock ? 'Session attendance locked' : 'Session attendance unlocked');
        this.toast.show(msg, { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
      },
      error: (err) => {
        this.locking.set(false);
        this.toast.show(
          err?.error?.error?.message ?? (lock ? 'Error locking session' : 'Error unlocking session'),
          { variant: 'error', durationMs: 4000, actionLabel: 'Close' },
        );
      }
    });
  }

  goBack(): void {
    const batchId = this.session()?.batch_id;
    if (batchId) {
      void this.router.navigate(['/batches', batchId]);
      return;
    }
    window.history.back();
  }
}
