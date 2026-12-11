import { Component, computed, DestroyRef, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin, of, switchMap } from 'rxjs';
import { BatchService } from '../../../core/services/batch.service';
import { SessionService } from '../../../core/services/session.service';
import { AttendanceRecord, AttendanceService } from '../../../core/services/attendance.service';
import { Attendance, AttendanceStatus, Batch, Session, BatchMember, MemberProfile } from '../../../core/models';
import { TailwindDialogService } from '../../../shared/components/modal/tailwind-dialog.service';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingOverlayComponent } from '../../../shared/components/loading-overlay/loading-overlay.component';
import { SessionFormComponent } from '../../sessions/session-form/session-form.component';
import { ClassAttendancePanelComponent } from '../class-attendance-panel/class-attendance-panel.component';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { TooltipDirective } from '../../../shared/directives/tooltip.directive';
import { ToastService } from '../../../shared/components/toast/toast.service';

const ATTENDANCE_STATUS_STYLES: Readonly<Record<AttendanceStatus, { cell: string; badge: string }>> = {
  present: {
    cell: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    badge: 'bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/30',
  },
  late: {
    cell: 'bg-amber-50/70 dark:bg-amber-950/30',
    badge: 'bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-400/30',
  },
  absent: {
    cell: 'bg-rose-50/70 dark:bg-rose-950/30',
    badge: 'bg-rose-100 text-rose-800 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-500/20 dark:text-rose-300 dark:ring-rose-400/30',
  },
  excused: {
    cell: 'bg-purple-50/70 dark:bg-purple-950/30',
    badge: 'bg-purple-100 text-purple-800 ring-1 ring-inset ring-purple-600/20 dark:bg-purple-500/20 dark:text-purple-300 dark:ring-purple-400/30',
  },
};

function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

@Component({
  selector: 'app-batch-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    AppIconComponent, TooltipDirective,
    StatusBadgeComponent, PageHeaderComponent, LoadingOverlayComponent,
    ClassAttendancePanelComponent,
  ],
  templateUrl: './batch-detail.component.html',
  styleUrl: './batch-detail.component.scss'
})
export class BatchDetailComponent implements OnInit {
  private readonly batchService = inject(BatchService);
  private readonly sessionService = inject(SessionService);
  private readonly attendanceService = inject(AttendanceService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = inject(TailwindDialogService);
  private readonly toast = inject(ToastService);

  private pendingClassId: number | null = null;

  readonly loading = signal(false);
  readonly updatingStatus = signal(false);
  readonly lockingSessionId = signal<number | null>(null);
  readonly showAllMatrixClasses = signal(false);
  readonly activeTab = signal<'info' | 'students' | 'classes' | 'attendance'>('info');
  readonly batch = signal<Batch | null>(null);
  readonly members = signal<BatchMember[]>([]);
  readonly sessions = signal<Session[]>([]);
  readonly attendance = signal<Record<string, AttendanceStatus | null>>({});
  readonly attendanceNotes = signal<Record<string, string>>({});
  readonly selectedMember = signal<BatchMember | null>(null);
  readonly selectedSession = signal<Session | null>(null);
  readonly failedPhotoIds = signal<ReadonlySet<number>>(new Set());
  readonly chronologicalSessions = computed(() => [...this.sessions()].reverse());
  readonly conductedSessions = computed(() => {
    const today = todayIsoDate();
    return this.chronologicalSessions().filter((s) => this.isConductedSession(s, today));
  });
  readonly matrixSessions = computed(() =>
    this.showAllMatrixClasses() ? this.chronologicalSessions() : this.conductedSessions()
  );
  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const tab = params.get('tab');
      if (tab === 'info' || tab === 'students' || tab === 'classes' || tab === 'attendance') {
        this.activeTab.set(tab);
      }

      const rawClassId = params.get('classId');
      const parsedClassId = rawClassId ? Number(rawClassId) : NaN;
      if (Number.isInteger(parsedClassId) && parsedClassId > 0) {
        this.pendingClassId = parsedClassId;
        if (!params.get('tab')) {
          this.activeTab.set('classes');
        }
        const matched = this.sessions().find((s) => s.id === parsedClassId) ?? null;
        if (matched) {
          this.selectedSession.set(matched);
        }
      } else {
        this.pendingClassId = null;
        this.selectedSession.set(null);
      }
    });

    this.load();
  }

  onTabKeydown(event: KeyboardEvent): void {
    if (!(event.currentTarget instanceof HTMLElement)) return;
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const currentIndex = tabs.indexOf(event.target as HTMLButtonElement);
    if (currentIndex < 0) return;

    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    tabs[nextIndex].click();
    tabs[nextIndex].focus();
  }

  load(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    forkJoin({
      batch: this.batchService.get(id),
      members: this.batchService.getMembers(id),
      sessions: this.sessionService.getAllByBatch(id),
    }).pipe(switchMap(result => {
      const sessions = result.sessions.sort((a, b) => b.session_date.localeCompare(a.session_date) || b.id - a.id);
      return (sessions.length ? forkJoin(sessions.map(s => this.attendanceService.getBySession(s.id))) : of([]))
        .pipe(switchMap(records => of({ ...result, sessions, records })));
    })).subscribe({
      next: ({ batch, members, sessions, records }) => {
        this.batch.set(batch.data);
        const sortedMembers = [...members.data].sort((a, b) =>
          `${a.member.first_name} ${a.member.last_name}`.localeCompare(`${b.member.first_name} ${b.member.last_name}`)
        );
        this.members.set(sortedMembers);
        this.sessions.set(sessions);
        const map: Record<string, AttendanceStatus | null> = {};
        const notesMap: Record<string, string> = {};
        records.forEach((res, i) => res.data.forEach((a: Attendance) => {
          const key = `${sessions[i].id}:${a.member_id}`;
          map[key] = a.status;
          if (a.notes) notesMap[key] = a.notes;
        }));
        this.attendance.set(map);
        this.attendanceNotes.set(notesMap);
        const targetSessionId = this.pendingClassId ?? this.selectedSession()?.id ?? null;
        if (targetSessionId !== null) {
          this.selectedSession.set(sessions.find(s => s.id === targetSessionId) ?? null);
        }
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show('Could not load batch details and attendance.', { variant: 'error' });
      }
    });
  }

  attendanceOf(sessionId: number, memberId: number): AttendanceStatus | null {
    return this.attendance()[`${sessionId}:${memberId}`] ?? null;
  }

  hasAnyAttendance(sessionId: number): boolean {
    return this.members().some((m) => this.attendanceOf(sessionId, m.member_id) !== null);
  }

  private isConductedSession(session: Session, today: string): boolean {
    if (this.hasAnyAttendance(session.id)) return true;
    if (session.status === 'cancelled' || session.status === 'postponed') return false;
    return session.status === 'completed' || session.session_date <= today;
  }

  presentCount(memberId: number): number {
    return this.sessions().filter(s => ['present', 'late', 'excused'].includes(this.attendanceOf(s.id, memberId) ?? '')).length;
  }

  matrixAttendedCount(memberId: number): number {
    return this.matrixSessions().filter(s => ['present', 'late', 'excused'].includes(this.attendanceOf(s.id, memberId) ?? '')).length;
  }

  matrixAttendancePercent(memberId: number): number {
    const total = this.matrixSessions().length;
    if (!total) return 0;
    return Math.round((this.matrixAttendedCount(memberId) / total) * 100);
  }

  countByStatus(sessionId: number, status: AttendanceStatus): number {
    return this.members().filter(member => this.attendanceOf(sessionId, member.member_id) === status).length;
  }

  memberPhotoUrl(member: MemberProfile): string | null {
    if (this.failedPhotoIds().has(member.id)) return null;
    const url = (member.photo_url || member.profile_photo_url || '').trim();
    return url || null;
  }

  markPhotoFailed(memberId: number): void {
    this.failedPhotoIds.update((current) => {
      if (current.has(memberId)) return current;
      const next = new Set(current);
      next.add(memberId);
      return next;
    });
  }

  memberInitials(member: MemberProfile): string {
    const initials = `${member.first_name?.[0] ?? ''}${member.last_name?.[0] ?? ''}`.trim().toUpperCase();
    return initials || '?';
  }

  statusLabel(status: AttendanceStatus | null): string {
    return status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Not marked';
  }

  cellTooltip(session: Session, member: BatchMember): string {
    const status = this.attendanceOf(session.id, member.member_id);
    const note = this.attendanceNotes()[`${session.id}:${member.member_id}`];
    const base = `${member.member.first_name} ${member.member.last_name} · ${session.session_date}: ${this.statusLabel(status)}`;
    return note ? `${base} (${note})` : base;
  }

  matrixCellClass(status: AttendanceStatus | null): string {
    return status ? ATTENDANCE_STATUS_STYLES[status].cell : 'bg-gray-50/60 dark:bg-gray-800/30';
  }

  matrixBadgeClass(status: AttendanceStatus | null): string {
    return status
      ? ATTENDANCE_STATUS_STYLES[status].badge
      : 'text-gray-400 dark:text-gray-500';
  }

  formatSessionTime(session: Session): string {
    const start = session.start_time ? session.start_time.slice(0, 5) : '';
    const end = session.end_time ? session.end_time.slice(0, 5) : '';
    const hours = session.duration_hours != null ? `${session.duration_hours}h` : '';
    if (!start && !hours) return '—';
    const range = start && end ? `${start} – ${end}` : start;
    if (range && hours) return `${range} (${hours})`;
    return range || hours;
  }

  statusClass(status: AttendanceStatus | null): string {
    switch (status) {
      case 'present': return 'text-emerald-700 dark:text-emerald-400';
      case 'late': return 'text-amber-700 dark:text-amber-400';
      case 'excused': return 'text-purple-700 dark:text-purple-400';
      case 'absent': return 'text-rose-700 dark:text-rose-400';
      default: return 'text-gray-400';
    }
  }

  attendedMembers(sessionId: number): BatchMember[] {
    return this.members().filter(m => ['present', 'late'].includes(this.attendanceOf(sessionId, m.member_id) ?? ''));
  }

  selectTab(tab: 'info' | 'students' | 'classes' | 'attendance'): void {
    this.activeTab.set(tab);
    this.selectedMember.set(null);
    this.selectedSession.set(null);
    this.pendingClassId = null;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab, classId: null },
      queryParamsHandling: 'merge',
    });
  }

  openClass(session: Session): void {
    this.activeTab.set('classes');
    this.selectedMember.set(null);
    this.selectedSession.set(session);
    this.pendingClassId = session.id;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: 'classes', classId: session.id },
      queryParamsHandling: 'merge',
    });
  }

  closeClass(): void {
    this.selectedSession.set(null);
    this.pendingClassId = null;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: 'classes', classId: null },
      queryParamsHandling: 'merge',
    });
  }

  onAttendanceSaved(event: { sessionId: number; records: AttendanceRecord[] }): void {
    this.attendance.update((current) => {
      const next = { ...current };
      for (const rec of event.records) {
        next[`${event.sessionId}:${rec.member_id}`] = rec.status;
      }
      return next;
    });
    this.attendanceNotes.update((current) => {
      const next = { ...current };
      for (const rec of event.records) {
        const key = `${event.sessionId}:${rec.member_id}`;
        if (rec.notes) next[key] = rec.notes;
        else delete next[key];
      }
      return next;
    });
  }

  addSession(): void {
    const ref = this.dialog.open<SessionFormComponent, { batch_id: number }, boolean>(SessionFormComponent, {
      width: '560px',
      data: { batch_id: this.batch()!.id },
      ariaLabel: 'Add session to batch',
    });
    ref.afterClosed().subscribe(saved => { if (saved) this.load(); });
  }

  toggleSessionLock(session: Session): void {
    if (this.lockingSessionId() !== null) return;
    if (session.attendance_locked) {
      const ref = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
        data: {
          title: 'Unlock Attendance',
          message: `Unlock attendance for ${session.session_title || session.session_date}? This will allow attendance records to be edited again.`,
          confirmLabel: 'Unlock',
        },
        ariaLabel: 'Confirm unlocking session attendance',
      });
      ref.afterClosed().subscribe((confirmed) => {
        if (confirmed) this.executeLockToggle(session, false);
      });
      return;
    }
    this.executeLockToggle(session, true);
  }

  private executeLockToggle(session: Session, lock: boolean): void {
    this.lockingSessionId.set(session.id);
    const req$ = lock ? this.sessionService.lock(session.id) : this.sessionService.unlock(session.id);
    req$.subscribe({
      next: (res) => {
        const updated = res.data;
        this.sessions.update((list) => list.map((s) => (s.id === updated.id ? updated : s)));
        if (this.selectedSession()?.id === updated.id) {
          this.selectedSession.set(updated);
        }
        this.lockingSessionId.set(null);
        this.toast.show(lock ? 'Session attendance locked' : 'Session attendance unlocked', {
          variant: 'success',
          durationMs: 3000,
          actionLabel: 'Close',
        });
      },
      error: (err) => {
        this.lockingSessionId.set(null);
        this.toast.show(
          err?.error?.error?.message ?? (lock ? 'Could not lock session attendance.' : 'Could not unlock session attendance.'),
          { variant: 'error', durationMs: 4000, actionLabel: 'Close' },
        );
      },
    });
  }

  startBatch(): void {
    const current = this.batch();
    if (!current || current.status !== 'upcoming' || this.updatingStatus()) return;
    this.updatingStatus.set(true);
    this.batchService.start(current.id).subscribe({
      next: (res) => {
        this.batch.set(res.data);
        this.updatingStatus.set(false);
        this.toast.show('Batch started', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
      },
      error: (err) => {
        this.updatingStatus.set(false);
        this.toast.show(err?.error?.error?.message ?? 'Could not start batch.', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      },
    });
  }

  completeBatch(): void {
    const current = this.batch();
    if (!current || current.status !== 'active' || this.updatingStatus()) return;
    this.updatingStatus.set(true);
    this.batchService.update(current.id, { status: 'completed' }).subscribe({
      next: (res) => {
        this.batch.set(res.data);
        this.updatingStatus.set(false);
        this.toast.show('Batch completed', { variant: 'success', durationMs: 3000, actionLabel: 'Close' });
      },
      error: (err) => {
        this.updatingStatus.set(false);
        this.toast.show(err?.error?.error?.message ?? 'Could not complete batch.', { variant: 'error', durationMs: 4000, actionLabel: 'Close' });
      },
    });
  }
}
