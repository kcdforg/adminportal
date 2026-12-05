import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonCard,
  IonCardContent,
  IonContent,
  IonIcon,
  IonSpinner,
} from '@ionic/angular/standalone';
import { FamilyEnrollment } from '../core/member-models';
import { MemberApiService } from '../core/member-api.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.page.html',
  styleUrl: './courses.page.scss',
  imports: [RouterLink, IonCard, IonCardContent, IonContent, IonIcon, IonSpinner],
})
export class CoursesPage implements OnInit {
  private readonly api = inject(MemberApiService);
  readonly enrollments = signal<FamilyEnrollment[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getFamilyCourses().subscribe({
      next: (enrollments) => {
        this.enrollments.set(enrollments.filter((e) => !!e.batch));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Courses could not be loaded. Please try again later.');
        this.loading.set(false);
      },
    });
  }
}
