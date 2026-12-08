import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import {
  BatchClass,
  FamilyEnrollment,
  formatBatchSchedule,
  formatBatchStatus,
} from '../core/member-models';
import { MemberApiService } from '../core/member-api.service';

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.page.html',
  styleUrl: './course-detail.page.scss',
  imports: [DatePipe, RouterLink, IonContent, IonIcon, IonSpinner],
})
export class CourseDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(MemberApiService);
  readonly classes = signal<BatchClass[]>([]);
  readonly enrollment = signal<FamilyEnrollment | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');

  readonly batchStatus = formatBatchStatus;
  readonly batchSchedule = formatBatchSchedule;

  ngOnInit(): void {
    const batchId = Number(this.route.snapshot.paramMap.get('id'));
    const studentId = Number(this.route.snapshot.queryParamMap.get('student'));
    if (!Number.isInteger(batchId) || batchId < 1 || !Number.isInteger(studentId) || studentId < 1) {
      this.error.set('This course could not be identified.');
      this.loading.set(false);
      return;
    }

    forkJoin({
      classes: this.api.getBatchClasses(batchId, studentId),
      enrollments: this.api.getFamilyCourses(),
    }).subscribe({
      next: ({ classes, enrollments }) => {
        const enrollment = enrollments.find(item =>
          Number(item.batch_id) === batchId && Number(item.member_id) === studentId);
        if (!enrollment) {
          this.error.set('This course is no longer available for your family.');
          this.loading.set(false);
          return;
        }
        this.enrollment.set(enrollment);
        this.classes.set(classes);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Classes could not be loaded. Please try again later.');
        this.loading.set(false);
      },
    });
  }

  label(c: BatchClass): string {
    if (c.attendance_status === null) return 'Not marked';
    if (c.attendance_status === 'excused') return 'Excused';
    return c.attendance_status === 'present' || c.attendance_status === 'late' ? 'Attended' : 'Absent';
  }
}
