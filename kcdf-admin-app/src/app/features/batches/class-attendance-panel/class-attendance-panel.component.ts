import { Component, computed, effect, inject, input, output, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService, AttendanceRecord } from '../../../core/services/attendance.service';
import { AttendanceStatus, BatchMember, MemberProfile, Session } from '../../../core/models';
import { AppIconComponent } from '../../../shared/components/icon/app-icon.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { ToastService } from '../../../shared/components/toast/toast.service';

export type ClassAttendanceFilter = 'all' | 'attended' | 'absent' | 'unmarked';

interface StudentAttendanceRow {
  member_id: number;
  member: MemberProfile;
  name: string;
  email: string | null;
  enrollmentStatus: BatchMember['status'];
  canEdit: boolean;
  status: AttendanceStatus | null;
  savedNotes: string;
}

interface StatusOption {
  value: AttendanceStatus;
  label: string;
  icon: 'check' | 'x';
  activeClass: string;
  inactiveClass: string;
  inactiveIconClass: string;
}

const STATUS_OPTIONS: readonly StatusOption[] = [
  {
    value: 'present',
    label: 'Present',
    icon: 'check',
    activeClass: 'border-emerald-600 bg-emerald-600 text-white shadow-xs dark:border-emerald-500 dark:bg-emerald-600',
    inactiveClass: 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300',
    inactiveIconClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    value: 'absent',
    label: 'Absent',
    icon: 'x',
    activeClass: 'border-rose-600 bg-rose-600 text-white shadow-xs dark:border-rose-500 dark:bg-rose-600',
    inactiveClass: 'border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-700 dark:hover:bg-rose-950/40 dark:hover:text-rose-300',
    inactiveIconClass: 'text-rose-600 dark:text-rose-400',
  },
];

@Component({
  selector: 'app-class-attendance-panel',
  standalone: true,
  imports: [CommonModule, AppIconComponent, StatusBadgeComponent],
  templateUrl: './class-attendance-panel.component.html',
})
export class ClassAttendancePanelComponent implements OnDestroy {
  private readonly attendanceService = inject(AttendanceService);
  private readonly toast = inject(ToastService);

  readonly session = input.required<Session>();
  readonly members = input.required<BatchMember[]>();
  readonly attendance = input.required<Record<string, AttendanceStatus | null>>();
  readonly attendanceNotes = input.required<Record<string, string>>();
  readonly locking = input<boolean>(false);

  readonly back = output<void>();
  readonly toggleLock = output<Session>();
  readonly attendanceSaved = output<{ sessionId: number; records: AttendanceRecord[] }>();

  readonly statusOptions = STATUS_OPTIONS;
  readonly searchQuery = signal('');
  readonly statusFilter = signal<ClassAttendanceFilter>('all');
  readonly savingMemberIds = signal<ReadonlySet<number>>(new Set());
  readonly recentlySavedIds = signal<ReadonlySet<number>>(new Set());
  readonly bulkSaving = signal(false);
  readonly draftNotes = signal<Record<number, string>>({});
  readonly failedPhotoIds = signal<ReadonlySet<number>>(new Set());

  private lastSessionId: number | null = null;
  private readonly savedTimers = new Map<number, ReturnType<typeof setTimeout>>();

  constructor() {
    effect(() => {
      const currentId = this.session().id;
      if (this.lastSessionId !== currentId) {
        this.lastSessionId = currentId;
        this.searchQuery.set('');
        this.statusFilter.set('all');
        this.draftNotes.set({});
        this.savingMemberIds.set(new Set());
        this.recentlySavedIds.set(new Set());
      }
    });
  }

  ngOnDestroy(): void {
    for (const timer of this.savedTimers.values()) {
      clearTimeout(timer);
    }
    this.savedTimers.clear();
  }

  readonly rows = computed<StudentAttendanceRow[]>(() => {
    const sessionId = this.session().id;
    const attMap = this.attendance();
    const notesMap = this.attendanceNotes();

    return this.members()
      .filter((m) => m.status === 'active' || attMap[`${sessionId}:${m.member_id}`] != null)
      .map((m) => {
        const key = `${sessionId}:${m.member_id}`;
        return {
          member_id: m.member_id,
          member: m.member,
          name: `${m.member.first_name} ${m.member.last_name}`.trim(),
          email: m.member.email ?? null,
          enrollmentStatus: m.status,
          canEdit: m.status === 'active',
          status: attMap[key] ?? null,
          savedNotes: notesMap[key] ?? '',
        };
      });
  });

  readonly summary = computed(() => {
    const list = this.rows();
    let attended = 0;
    let absent = 0;
    let unmarked = 0;
    for (const r of list) {
      if (r.status === 'present' || r.status === 'late') attended++;
      else if (r.status === 'absent') absent++;
      else if (r.status === null) unmarked++;
    }
    return {
      total: list.length,
      attended,
      absent,
      unmarked,
      marked: list.length - unmarked,
    };
  });

  readonly filteredRows = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const filter = this.statusFilter();

    return this.rows().filter((r) => {
      if (filter === 'attended' && r.status !== 'present' && r.status !== 'late') return false;
      if (filter === 'absent' && r.status !== 'absent') return false;
      if (filter === 'unmarked' && r.status !== null) return false;
      if (!query) return true;
      return r.name.toLowerCase().includes(query) || (r.email?.toLowerCase().includes(query) ?? false);
    });
  });

  readonly editableVisibleCount = computed(() =>
    this.filteredRows().filter((r) => r.canEdit).length
  );

  readonly unmarkedVisibleCount = computed(() =>
    this.filteredRows().filter((r) => r.canEdit && r.status === null).length
  );

  formatSessionTime(s: Session): string {
    const start = s.start_time ? s.start_time.slice(0, 5) : '';
    const end = s.end_time ? s.end_time.slice(0, 5) : '';
    const hours = s.duration_hours != null ? `${s.duration_hours}h` : '';
    if (!start && !hours) return '—';
    const range = start && end ? `${start} – ${end}` : start;
    if (range && hours) return `${range} (${hours})`;
    return range || hours;
  }

  noteValue(row: StudentAttendanceRow): string {
    return this.draftNotes()[row.member_id] ?? row.savedNotes;
  }

  onNoteInput(memberId: number, value: string): void {
    this.draftNotes.update((map) => ({ ...map, [memberId]: value }));
  }

  saveNoteIfChanged(row: StudentAttendanceRow): void {
    if (this.session().attendance_locked || !row.canEdit || this.bulkSaving()) return;
    if (this.savingMemberIds().has(row.member_id)) return;
    if (row.status === null) return;

    const trimmed = this.noteValue(row).trim();
    if (trimmed === row.savedNotes.trim()) return;

    this.saveSingle(row.member_id, row.status, trimmed);
  }

  selectStatus(row: StudentAttendanceRow, status: AttendanceStatus): void {
    if (this.session().attendance_locked || !row.canEdit || this.bulkSaving()) return;
    if (this.savingMemberIds().has(row.member_id)) return;
    if (row.status === status) return;

    const trimmed = this.noteValue(row).trim();
    this.saveSingle(row.member_id, status, trimmed);
  }

  private saveSingle(memberId: number, status: AttendanceStatus, notes: string): void {
    const sessionId = this.session().id;
    const record: AttendanceRecord = {
      member_id: memberId,
      status,
      notes: notes || undefined,
    };

    this.savingMemberIds.update((set) => {
      const next = new Set(set);
      next.add(memberId);
      return next;
    });

    this.attendanceService.save(sessionId, [record]).subscribe({
      next: () => {
        this.removeSavingMember(memberId);
        this.clearDraftNoteIfMatching(memberId, notes);
        this.attendanceSaved.emit({ sessionId, records: [record] });
        this.markRecentlySaved(memberId);
      },
      error: (err) => {
        this.removeSavingMember(memberId);
        this.toast.show(err?.error?.error?.message ?? 'Could not save attendance.', {
          variant: 'error',
          durationMs: 4000,
          actionLabel: 'Close',
        });
      },
    });
  }

  markAll(status: AttendanceStatus): void {
    if (this.session().attendance_locked || this.bulkSaving() || this.savingMemberIds().size > 0) return;

    const targetRows = this.filteredRows().filter((r) => r.canEdit && r.status !== status);
    if (targetRows.length === 0) {
      this.toast.show(`All visible students are already marked ${status}.`, {
        variant: 'info',
        durationMs: 2500,
        actionLabel: 'Close',
      });
      return;
    }

    this.saveBulk(targetRows, status);
  }

  markUnmarkedAs(status: AttendanceStatus): void {
    if (this.session().attendance_locked || this.bulkSaving() || this.savingMemberIds().size > 0) return;

    const targetRows = this.filteredRows().filter((r) => r.canEdit && r.status === null);
    if (targetRows.length === 0) return;

    this.saveBulk(targetRows, status);
  }

  private saveBulk(targetRows: StudentAttendanceRow[], status: AttendanceStatus): void {
    const sessionId = this.session().id;
    const records: AttendanceRecord[] = targetRows.map((row) => ({
      member_id: row.member_id,
      status,
      notes: this.noteValue(row).trim() || undefined,
    }));

    this.bulkSaving.set(true);
    this.attendanceService.save(sessionId, records).subscribe({
      next: () => {
        this.bulkSaving.set(false);
        this.draftNotes.update((map) => {
          const next = { ...map };
          for (const rec of records) {
            delete next[rec.member_id];
          }
          return next;
        });
        this.attendanceSaved.emit({ sessionId, records });
        this.toast.show(
          `Marked ${records.length} student${records.length === 1 ? '' : 's'} ${status}`,
          { variant: 'success', durationMs: 3000, actionLabel: 'Close' }
        );
      },
      error: (err) => {
        this.bulkSaving.set(false);
        this.toast.show(err?.error?.error?.message ?? 'Could not save attendance.', {
          variant: 'error',
          durationMs: 4000,
          actionLabel: 'Close',
        });
      },
    });
  }

  isSavingRow(memberId: number): boolean {
    return this.savingMemberIds().has(memberId);
  }

  isRecentlySaved(memberId: number): boolean {
    return this.recentlySavedIds().has(memberId);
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

  private removeSavingMember(memberId: number): void {
    this.savingMemberIds.update((set) => {
      if (!set.has(memberId)) return set;
      const next = new Set(set);
      next.delete(memberId);
      return next;
    });
  }

  private clearDraftNoteIfMatching(memberId: number, savedNotes: string): void {
    const current = this.draftNotes()[memberId];
    if (current !== undefined && current.trim() === savedNotes) {
      this.draftNotes.update((map) => {
        const next = { ...map };
        delete next[memberId];
        return next;
      });
    }
  }

  private markRecentlySaved(memberId: number): void {
    const existing = this.savedTimers.get(memberId);
    if (existing) clearTimeout(existing);

    this.recentlySavedIds.update((set) => {
      const next = new Set(set);
      next.add(memberId);
      return next;
    });

    const timer = setTimeout(() => {
      this.savedTimers.delete(memberId);
      this.recentlySavedIds.update((set) => {
        if (!set.has(memberId)) return set;
        const next = new Set(set);
        next.delete(memberId);
        return next;
      });
    }, 1800);

    this.savedTimers.set(memberId, timer);
  }
}
