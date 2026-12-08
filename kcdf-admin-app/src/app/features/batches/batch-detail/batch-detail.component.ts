import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';
import { BatchService } from '../../../core/services/batch.service';
import { SessionService } from '../../../core/services/session.service';
import { AttendanceService } from '../../../core/services/attendance.service';
import { Attendance, AttendanceStatus, Batch, Session, BatchMember } from '../../../core/models';
import { TailwindDialogService } from '../../../shared/components/modal/tailwind-dialog.service';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingOverlayComponent } from '../../../shared/components/loading-overlay/loading-overlay.component';
import { SessionFormComponent } from '../../sessions/session-form/session-form.component';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { TooltipDirective } from '../../../shared/directives/tooltip.directive';
import { ToastService } from '../../../shared/components/toast/toast.service';

@Component({
  selector: 'app-batch-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    AppIconComponent, TooltipDirective,
    StatusBadgeComponent, PageHeaderComponent, LoadingOverlayComponent,
  ],
  templateUrl: './batch-detail.component.html',
  styleUrl: './batch-detail.component.scss'
})
export class BatchDetailComponent implements OnInit {
  private readonly batchService = inject(BatchService);
  private readonly sessionService = inject(SessionService);
  private readonly attendanceService = inject(AttendanceService);
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(TailwindDialogService);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly updatingStatus = signal(false);
  readonly activeTab = signal<'info' | 'students' | 'classes' | 'attendance'>('info');
  readonly batch = signal<Batch | null>(null);
  readonly members = signal<BatchMember[]>([]);
  readonly sessions = signal<Session[]>([]);
  readonly attendance = signal<Record<string, AttendanceStatus | null>>({});
  readonly selectedMember = signal<BatchMember | null>(null);
  readonly selectedSession = signal<Session | null>(null);
  readonly chronologicalSessions = computed(() => [...this.sessions()].reverse());
  ngOnInit(): void { this.load(); }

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
        this.members.set(members.data);
        this.sessions.set(sessions);
        const map: Record<string, AttendanceStatus | null> = {};
        records.forEach((res, i) => res.data.forEach((a: Attendance) => { map[`${sessions[i].id}:${a.member_id}`] = a.status; }));
        this.attendance.set(map);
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

  presentCount(memberId: number): number {
    return this.sessions().filter(s => ['present', 'late', 'excused'].includes(this.attendanceOf(s.id, memberId) ?? '')).length;
  }

  countByStatus(sessionId: number, status: AttendanceStatus): number {
    return this.members().filter(member => this.attendanceOf(sessionId, member.member_id) === status).length;
  }

  statusLabel(status: AttendanceStatus | null): string {
    return status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Not marked';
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
      case 'present': return 'text-green-700 dark:text-green-400';
      case 'late': return 'text-amber-700 dark:text-amber-400';
      case 'excused': return 'text-blue-700 dark:text-blue-400';
      case 'absent': return 'text-red-700 dark:text-red-400';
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
  }

  addSession(): void {
    const ref = this.dialog.open<SessionFormComponent, { batch_id: number }, boolean>(SessionFormComponent, {
      width: '560px',
      data: { batch_id: this.batch()!.id },
      ariaLabel: 'Add session to batch',
    });
    ref.afterClosed().subscribe(saved => { if (saved) this.load(); });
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
