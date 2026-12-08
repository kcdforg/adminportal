import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { MemberApiService } from '../core/member-api.service';
import { BatchClass } from '../core/member-models';
import { CourseDetailPage } from './course-detail.page';

describe('CourseDetailPage', () => {
  const session: BatchClass = {
    id: 1, session_number: 1, session_title: null, session_date: '2026-01-01',
    start_time: null, end_time: null, status: 'completed', attendance_status: null,
  };
  let api: jasmine.SpyObj<MemberApiService>;

  beforeEach(async () => {
    api = jasmine.createSpyObj<MemberApiService>('MemberApiService', ['getBatchClasses', 'getFamilyCourses']);
    api.getBatchClasses.and.returnValue(of([session]));
    api.getFamilyCourses.and.returnValue(of([{
      id: 1, member_id: 2, batch_id: 20, status: 'active',
    }]));
    await TestBed.configureTestingModule({
      imports: [CourseDetailPage],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: new Map([['id', '20']]), queryParamMap: new Map([['student', '2']]) } } },
        { provide: MemberApiService, useValue: api },
      ],
    }).compileComponents();
  });

  it('loads the selected student and batch', () => {
    const fixture = TestBed.createComponent(CourseDetailPage);
    fixture.detectChanges();
    expect(api.getBatchClasses).toHaveBeenCalledOnceWith(20, 2);
    expect(fixture.componentInstance.classes()).toEqual([session]);
  });

  it('shows the approved labels for every attendance status', () => {
    const component = TestBed.createComponent(CourseDetailPage).componentInstance;
    expect(component.label({ ...session, attendance_status: 'present' })).toBe('Attended');
    expect(component.label({ ...session, attendance_status: 'late' })).toBe('Attended');
    expect(component.label({ ...session, attendance_status: 'excused' })).toBe('Excused');
    expect(component.label({ ...session, attendance_status: 'absent' })).toBe('Absent');
    expect(component.label(session)).toBe('Not marked');
  });

  it('reports an authorization or loading failure', () => {
    api.getBatchClasses.and.returnValue(throwError(() => new Error('Forbidden')));
    const fixture = TestBed.createComponent(CourseDetailPage);
    fixture.detectChanges();
    expect(fixture.componentInstance.error()).toContain('could not be loaded');
  });

  it('formats upcoming flexible schedule and empty message', () => {
    api.getBatchClasses.and.returnValue(of([]));
    api.getFamilyCourses.and.returnValue(of([{
      id: 1,
      member_id: 2,
      batch_id: 20,
      status: 'active',
      batch: {
        id: 20,
        batch_name: 'Flex Batch',
        schedule_type: 'flexible',
        start_date: null,
        status: 'upcoming',
        program_id: 10,
        program: { id: 10, program_name: 'Yoga', program_type: 'class' },
      },
    }]));
    const fixture = TestBed.createComponent(CourseDetailPage);
    fixture.detectChanges();
    expect(fixture.componentInstance.batchStatus('upcoming')).toBe('Upcoming');
    expect(fixture.componentInstance.batchSchedule(fixture.componentInstance.enrollment()?.batch)).toBe('Flexible schedule');
    expect(fixture.nativeElement.textContent).toContain('This batch has not started yet.');
  });
});
