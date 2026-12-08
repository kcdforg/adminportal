export interface MemberSessionProfile {
  id: number;
  profile_id: number;
  login_id: number;
  username: string;
  display_name: string;
  first_name: string;
  last_name: string;
  email: string;
  family_ids: number[];
}

export interface MemberProfile {
  id: number;
  first_name: string;
  middle_name?: string | null;
  last_name: string;
  email?: string | null;
  mobile?: string | null;
  date_of_birth?: string | null;
  gender?: string | null;
  photo_url?: string | null;
  blood_group?: string | null;
}

export interface FamilyMember {
  id: number;
  profile_id: number;
  relationship_type: string;
  member_role: string;
  profile: MemberProfile;
}

export interface ParentGroup {
  id: number;
  group_name: string;
  display_name?: string | null;
  description: string | null;
  visibility: string;
  status?: string;
  category_id?: number | null;
  member_count?: number;
  my_role?: string | null;
  created_at?: string;
  updated_at?: string;
  category?: {
    id?: number;
    category_name: string;
    description?: string | null;
    status?: 'active' | 'inactive';
  } | null;
}

export interface GroupMemberCandidate {
  id: number;
  first_name: string;
  last_name: string;
  email: string | null;
  mobile: string | null;
}

export interface GroupMember {
  id: number;
  member_id: number;
  member_role: 'owner' | 'admin' | 'moderator' | 'member';
  joined_at: string;
  member_name: string;
  status: 'active' | 'left' | 'banned';
  email?: string | null;
  mobile?: string | null;
}

export interface GroupContent {
  id: number;
  group_id: number;
  content_type: 'announcement' | 'poll' | 'event';
  title: string;
  content: string | null;
  status: string;
  created_at: string;
  content_data: {
    options?: string[];
    allow_multiple?: boolean;
    allow_vote_change?: boolean;
    show_results_before_voting?: boolean;
    closes_at?: string | null;
    start_at?: string;
    end_at?: string;
    location?: string | null;
    capacity?: number | null;
  };
  has_voted?: boolean;
  vote_count?: number;
  registered_count?: number;
  my_registration?: { id: number } | null;
}

export interface PollResults {
  options: Array<{ option_index: number; label: string; votes: number }>;
  total_votes: number;
}

export interface Course {
  id: number;
  program_name: string;
  program_type: string;
  description?: string | null;
  status?: string;
}

export interface FamilyEnrollment {
  id: number;
  member_id: number;
  batch_id: number;
  status: string;
  member?: { first_name?: string; last_name?: string } | null;
  batch?: CourseBatch | null;
}

export interface BatchClass {
  id: number;
  session_number: number | null;
  session_title: string | null;
  session_date: string;
  start_time: string | null;
  end_time: string | null;
  status: string;
  attendance_status: 'present' | 'absent' | 'late' | 'excused' | null;
}

export interface CourseBatch {
  id: number;
  batch_name: string;
  schedule_type?: 'flexible' | 'fixed';
  start_date: string | null;
  end_date?: string | null;
  schedule_days?: string | null;
  start_time?: string | null;
  end_time?: string | null;
  status: string;
  program_id: number;
  program?: Course | null;
}

export function formatBatchStatus(status?: string | null): string {
  switch (status) {
    case 'upcoming': return 'Upcoming';
    case 'active': return 'Active';
    case 'completed': return 'Completed';
    case 'cancelled': return 'Cancelled';
    default: return 'Active';
  }
}

export function formatBatchSchedule(batch?: CourseBatch | null): string {
  if (!batch || batch.schedule_type !== 'fixed') {
    return 'Flexible schedule';
  }
  const timeRange = batch.start_time && batch.end_time
    ? `${batch.start_time}–${batch.end_time}`
    : batch.start_time;
  const parts = [batch.schedule_days, timeRange].filter((part): part is string => !!part);
  return parts.length > 0 ? parts.join(' · ') : 'Fixed schedule';
}

export interface MemberPost {
  id: number;
  groupName: string;
  title: string;
  content: string | null;
  createdAt: string;
}

export interface MemberNotification {
  id: number;
  title: string;
  message: string;
  type: string;
  status: 'unread' | 'read' | 'archived';
  read_at: string | null;
  created_at: string;
}

export interface InvitationDetails {
  invite_code: string;
  invited_by: string;
  status: string;
  expires_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  profile: MemberSessionProfile;
}
