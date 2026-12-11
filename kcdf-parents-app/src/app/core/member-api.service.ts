import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, forkJoin, map, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ApiResponse, BatchClass, Course, CourseBatch, FamilyEnrollment, FamilyMember, GroupContent, GroupMember, GroupMemberCandidate,
  InvitationDetails, LoginResponse, MemberNotification, MemberPost, MemberProfile, ParentGroup, PollResults,
} from './member-models';

@Injectable({ providedIn: 'root' })
export class MemberApiService {
  private readonly http = inject(HttpClient);

  getProfile(profileId: number): Observable<MemberProfile> {
    return this.unwrap(this.http.get<ApiResponse<MemberProfile>>(`${environment.apiUrl}/members/${profileId}`));
  }

  getFamilyMembers(familyId: number): Observable<FamilyMember[]> {
    return this.unwrap(this.http.get<ApiResponse<FamilyMember[]>>(`${environment.apiUrl}/families/${familyId}/members`));
  }

  getGroups(): Observable<ParentGroup[]> {
    return this.unwrapList(this.http.get<ApiResponse<ParentGroup[] | { data: ParentGroup[] }>>(`${environment.apiUrl}/groups`));
  }

  getGroup(groupId: number): Observable<ParentGroup> {
    return this.unwrap(this.http.get<ApiResponse<ParentGroup>>(`${environment.apiUrl}/groups/${groupId}`));
  }

  getGroupMembers(groupId: number): Observable<GroupMember[]> {
    return this.unwrap(this.http.get<ApiResponse<GroupMember[]>>(`${environment.apiUrl}/groups/${groupId}/members`));
  }

  getGroupMemberCandidates(groupId: number, search = ''): Observable<GroupMemberCandidate[]> {
    const params = new URLSearchParams({ group_id: String(groupId), per_page: '100' });
    if (search.trim()) params.set('search', search.trim());
    return this.unwrapList(
      this.http.get<ApiResponse<GroupMemberCandidate[] | { data: GroupMemberCandidate[] }>>(
        `${environment.apiUrl}/groups/member-candidates?${params.toString()}`,
      ),
    );
  }

  addGroupMember(groupId: number, memberId: number): Observable<GroupMember> {
    return this.unwrap(this.http.post<ApiResponse<GroupMember>>(
      `${environment.apiUrl}/groups/${groupId}/members`,
      { member_id: memberId, member_role: 'member' },
    ));
  }

  updateGroupMemberRole(groupId: number, memberId: number, memberRole: GroupMember['member_role']): Observable<GroupMember> {
    return this.unwrap(this.http.put<ApiResponse<GroupMember>>(
      `${environment.apiUrl}/groups/${groupId}/members/${memberId}/role`,
      { member_role: memberRole },
    ));
  }

  removeGroupMember(groupId: number, memberId: number): Observable<unknown> {
    return this.http.delete(`${environment.apiUrl}/groups/${groupId}/members/${memberId}`, {
      body: { action: 'remove' },
    });
  }

  joinGroup(groupId: number): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/groups/${groupId}/join`, {});
  }

  getGroupContent(groupId: number, resource: 'posts' | 'polls' | 'events'): Observable<GroupContent[]> {
    return this.unwrapList(
      this.http.get<ApiResponse<GroupContent[] | { data: GroupContent[] }>>(
        `${environment.apiUrl}/groups/${groupId}/${resource}`,
      ),
    );
  }

  getMemberPosts(): Observable<MemberPost[]> {
    return this.getGroups().pipe(
      switchMap((groups) => {
        const accessibleGroups = groups.filter((group) => group.status === undefined || group.status === 'active');
        if (accessibleGroups.length === 0) {
          return of([]);
        }
        return forkJoin(accessibleGroups.map((group) => this.getGroupContent(group.id, 'posts').pipe(
          map((items) => items.map((post) => ({
          id: post.id,
          groupName: group.display_name || group.group_name,
          title: post.title,
          content: post.content,
          createdAt: post.created_at,
          })),
        )))).pipe(
          map((result) => result.reduce<MemberPost[]>((all, groupPosts) => all.concat(groupPosts), [])
            .sort((left, right) => right.createdAt.localeCompare(left.createdAt))),
        );
      }),
    );
  }

  createGroupContent(
    groupId: number,
    resource: 'posts' | 'polls' | 'events',
    data: Record<string, unknown>,
  ): Observable<GroupContent> {
    return this.unwrap(this.http.post<ApiResponse<GroupContent>>(
      `${environment.apiUrl}/groups/${groupId}/${resource}`,
      data,
    ));
  }

  voteOnPoll(groupId: number, pollId: number, optionIndexes: number[]): Observable<GroupContent> {
    return this.unwrap(this.http.post<ApiResponse<GroupContent>>(
      `${environment.apiUrl}/groups/${groupId}/polls/${pollId}/vote`,
      { option_indexes: optionIndexes },
    ));
  }

  getPollResults(groupId: number, pollId: number): Observable<PollResults> {
    return this.unwrap(this.http.get<ApiResponse<PollResults>>(
      `${environment.apiUrl}/groups/${groupId}/polls/${pollId}/results`,
    ));
  }

  registerForEvent(groupId: number, eventId: number): Observable<GroupContent> {
    return this.unwrap(this.http.post<ApiResponse<GroupContent>>(
      `${environment.apiUrl}/groups/${groupId}/events/${eventId}/registrations`,
      {},
    ));
  }

  cancelEventRegistration(groupId: number, eventId: number): Observable<unknown> {
    return this.http.delete(`${environment.apiUrl}/groups/${groupId}/events/${eventId}/registrations/me`);
  }

  getCourses(): Observable<Course[]> {
    return this.unwrapList(this.http.get<ApiResponse<Course[] | { data: Course[] }>>(`${environment.apiUrl}/programs`));
  }

  getFamilyCourses(): Observable<FamilyEnrollment[]> {
    return this.unwrap(this.http.get<ApiResponse<FamilyEnrollment[]>>(`${environment.apiUrl}/me/courses`));
  }

  getBatchClasses(batchId: number, studentId: number, status?: string): Observable<BatchClass[]> {
    const query = new URLSearchParams({ student_id: String(studentId) });
    if (status) {
      query.set('status', status);
    }
    return this.unwrap(this.http.get<ApiResponse<BatchClass[]>>(
      `${environment.apiUrl}/me/batches/${batchId}/sessions?${query.toString()}`,
    ));
  }

  getCourse(courseId: number): Observable<Course> {
    return this.unwrap(this.http.get<ApiResponse<Course>>(`${environment.apiUrl}/programs/${courseId}`));
  }

  getBatches(programId?: number): Observable<CourseBatch[]> {
    const query = programId ? `?program_id=${encodeURIComponent(String(programId))}` : '';
    return this.unwrapList(
      this.http.get<ApiResponse<CourseBatch[] | { data: CourseBatch[] }>>(`${environment.apiUrl}/batches${query}`),
    );
  }

  updateProfile(profileId: number, data: Pick<MemberProfile, 'email' | 'mobile'>): Observable<MemberProfile> {
    return this.unwrap(this.http.put<ApiResponse<MemberProfile>>(
      `${environment.apiUrl}/members/${profileId}`,
      data,
    ));
  }

  leaveGroup(groupId: number): Observable<unknown> {
    return this.http.delete(`${environment.apiUrl}/groups/${groupId}/leave`);
  }

  getNotifications(): Observable<MemberNotification[]> {
    return this.unwrapList(
      this.http.get<ApiResponse<MemberNotification[] | { data: MemberNotification[] }>>(
        `${environment.apiUrl}/notifications`,
      ),
    );
  }

  markNotificationRead(notificationId: number): Observable<MemberNotification> {
    return this.unwrap(this.http.patch<ApiResponse<MemberNotification>>(
      `${environment.apiUrl}/notifications/${notificationId}/read`,
      {},
    ));
  }

  getInvitation(code: string): Observable<InvitationDetails> {
    return this.unwrap(this.http.get<ApiResponse<InvitationDetails>>(
      `${environment.apiUrl}/invitations/${encodeURIComponent(code)}`,
    ));
  }

  acceptInvitation(
    code: string,
    details: { first_name: string; last_name: string; email: string; mobile: string; password: string },
  ): Observable<LoginResponse> {
    return this.http.post<ApiResponse<LoginResponse>>(
      `${environment.apiUrl}/invitations/${encodeURIComponent(code)}/accept`,
      details,
    ).pipe(
      map((response) => {
        if (!response.success) {
          throw new Error(response.message ?? 'Unable to accept invitation.');
        }
        return response.data;
      }),
    );
  }

  private unwrap<T>(request: Observable<ApiResponse<T>>): Observable<T> {
    return request.pipe(
      map((response) => {
        if (!response.success) {
          throw new Error(response.message ?? 'Unable to load data.');
        }
        return response.data;
      }),
    );
  }

  private unwrapList<T>(request: Observable<ApiResponse<T[] | { data: T[] }>>): Observable<T[]> {
    return request.pipe(
      map((response) => {
        if (!response.success) {
          throw new Error(response.message ?? 'Unable to load data.');
        }
        const value = response.data;
        if (Array.isArray(value)) {
          return value;
        }
        if (Array.isArray(value.data)) {
          return value.data;
        }
        throw new TypeError('The API returned an invalid list response.');
      }),
    );
  }
}
