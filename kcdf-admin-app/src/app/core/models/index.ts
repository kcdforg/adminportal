// ─── API Envelope ────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface JwtPayload {
  sub: string;
  profile_id: number | null;
  login_id: number;
  username: string;
  user_type: 'admin' | 'member';
  portal: 'admin' | 'member';
  roles: string[];
  family_ids: number[];
  iat: number;
  exp: number;
}

export interface AdminUser {
  id: number;
  profile_id: number | null;
  username: string;
  display_name: string;
  admin_role: AdminRole;
  first_name: string;
  last_name: string;
  email: string;
}

export type AdminRole = 'super_admin' | 'program_manager' | 'accounts' | 'readonly';

// ─── Member ──────────────────────────────────────────────────────────────────
export type Gender = 'male' | 'female' | 'other';
export type MemberStatus = 'active' | 'inactive' | 'suspended';

export interface MemberProfile {
  id: number;
  first_name: string;
  middle_name?: string | null;
  last_name: string;
  email: string | null;
  mobile: string | null;
  gender: Gender | null;
  date_of_birth: string | null;
  photo_url?: string | null;
  profile_photo_url: string | null;
  status: MemberStatus;
  has_login: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateMemberRequest {
  first_name: string;
  middle_name?: string | null;
  last_name: string;
  email?: string | null;
  mobile?: string | null;
  gender?: Gender | null;
  date_of_birth?: string | null;
  photo_url?: string | null;
  blood_group?: string | null;
}

export interface UpdateMemberRequest extends Partial<CreateMemberRequest> {
  status?: MemberStatus;
}

// ─── Family ──────────────────────────────────────────────────────────────────
export type FamilyStatus = 'active' | 'inactive' | 'suspended';
export type FamilyMemberRole = 'primary' | 'normal' | 'student';

export interface Family {
  id: number;
  family_code: string;
  family_name: string;
  status: FamilyStatus;
  address_id: number | null;
  address?: Address;
  member_count?: number;
  created_at: string;
  updated_at: string;
}

export interface FamilyMember {
  id: number;
  family_id: number;
  profile_id: number;
  relationship_type: 'father' | 'mother' | 'guardian' | 'child';
  member_role: FamilyMemberRole;
  status: 'active' | 'removed';
  created_at: string;
  updated_at: string;
  profile: {
    id: number;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    date_of_birth: string | null;
    gender: Gender | null;
    mobile: string | null;
    email: string | null;
    photo_url: string | null;
    blood_group: string | null;
    status: MemberStatus;
    created_at: string;
    updated_at: string;
  };
  login: MemberLogin | null;
}

export interface FamilyMemberRequest extends Partial<CreateMemberRequest> {
  profile_id?: number;
  relationship_type: FamilyMember['relationship_type'];
  member_role: FamilyMemberRole;
}

export interface MemberLogin {
  id: number;
  profile_id: number;
  username: string;
  display_name: string | null;
  is_active: boolean | number;
  last_login_at: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Address {
  id: number;
  address_line_1: string;
  address_line_2: string | null;
  taluk: string | null;
  village: string | null;
  city: string;
  state: string;
  postal_code: string | null;
  country: string;
}

export interface CreateAddressRequest {
  address_line_1: string;
  city: string;
  country: string;
  address_line_2?: string;
  taluk?: string;
  village?: string;
  state?: string;
  postal_code?: string;
}

export interface CreateFamilyRequest {
  family_code: string;
  family_name: string;
  status?: FamilyStatus;
  address?: CreateAddressRequest;
}

// ─── Trainer ─────────────────────────────────────────────────────────────────
export type TrainerStatus = 'active' | 'inactive' | 'on_leave';

export interface TrainerProfile {
  id: number;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  date_of_birth: string | null;
  gender: Gender | null;
  mobile: string | null;
  email: string | null;
  photo_url: string | null;
  blood_group: string | null;
  status: MemberStatus;
  created_at: string;
  updated_at: string;
}

export interface Trainer {
  id: number;
  trainer_code: string;
  profile_id: number;
  specialization: string | null;
  experience_years: number | null;
  bio: string | null;
  status: TrainerStatus;
  address_id: number | null;
  joined_at: string | null;
  address: Address | null;
  profile: TrainerProfile;
  created_at: string;
  updated_at: string;
}

export interface CreateTrainerRequest {
  profile: CreateMemberRequest;
  specialization?: string;
  experience_years?: number | null;
  bio?: string;
  joined_at?: string | null;
  address?: CreateAddressRequest;
}

export type UpdateTrainerRequest = Partial<Omit<CreateTrainerRequest, 'profile'>> & {
  profile?: UpdateMemberRequest;
  status?: TrainerStatus;
};

// ─── Program ─────────────────────────────────────────────────────────────────
export type ProgramType = 'class' | 'workshop' | 'camp' | 'event';
export type ProgramStatus = 'active' | 'inactive' | 'archived';

export interface Program {
  id: number;
  name: string;
  description: string | null;
  program_type: ProgramType;
  fee_amount: number;
  status: ProgramStatus;
  created_at: string;
  updated_at: string;
}

export interface CreateProgramRequest {
  name: string;
  description?: string;
  program_type: ProgramType;
  fee_amount: number;
}

// ─── Batch ───────────────────────────────────────────────────────────────────
export type BatchStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';
export type BatchScheduleType = 'flexible' | 'fixed';

export interface Batch {
  id: number;
  batch_name: string;
  schedule_type: BatchScheduleType;
  program_id: number;
  trainer_id: number;
  capacity: number | null;
  start_date: string | null;
  end_date: string | null;
  schedule_days: string | null;
  start_time: string | null;
  end_time: string | null;
  status: BatchStatus;
  enrolled_count?: number;
  program?: Program;
  trainer?: Trainer;
  created_at: string;
  updated_at: string;
}

export interface BatchMember {
  id: number;
  batch_id: number;
  member_id: number;
  joined_at: string;
  status: 'active' | 'dropped' | 'completed';
  member: MemberProfile;
}

export interface CreateBatchRequest {
  batch_name: string;
  program_id: number;
  trainer_id: number;
  schedule_type?: BatchScheduleType;
  capacity?: number | null;
  start_date?: string | null;
  end_date?: string | null;
  schedule_days?: string | null;
  start_time?: string | null;
  end_time?: string | null;
}

// ─── Session ─────────────────────────────────────────────────────────────────
export type SessionType = 'regular' | 'special' | 'exam' | 'workshop';
export type SessionStatus = 'scheduled' | 'completed' | 'cancelled' | 'postponed';

export interface Session {
  id: number;
  batch_id: number;
  session_date: string;
  start_time: string | null;
  end_time: string | null;
  duration_hours: number | null;
  session_title: string | null;
  session_type: SessionType;
  trainer_id: number | null;
  topics_covered: string | null;
  homework: string | null;
  notes: string | null;
  status: SessionStatus;
  attendance_locked: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateSessionRequest {
  batch_id: number;
  session_date: string;
  start_time?: string | null;
  end_time?: string | null;
  duration_hours?: number | null;
  session_title?: string;
  session_type?: SessionType;
  trainer_id?: number;
  topics_covered?: string;
  homework?: string;
  notes?: string;
}

// ─── Attendance ───────────────────────────────────────────────────────────────
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface Attendance {
  id: number | null;
  session_id: number;
  member_id: number;
  status: AttendanceStatus | null;
  notes: string | null;
  marked_by: number | null;
  recorded: boolean;
  member?: MemberProfile;
}

// ─── Enrollment ──────────────────────────────────────────────────────────────
export type EnrollmentStatus = 'active' | 'cancelled' | 'completed';
export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'waived';

export interface Enrollment {
  id: number;
  batch_id: number;
  member_id: number;
  family_id: number;
  enrolled_at: string;
  status: EnrollmentStatus;
  payment_status: PaymentStatus;
  notes: string | null;
  member?: MemberProfile;
  batch?: Batch;
  family?: Family;
}

export interface CreateEnrollmentRequest {
  batch_id: number;
  member_id: number;
  family_id: number;
  notes?: string;
}

// ─── Payment ─────────────────────────────────────────────────────────────────
export type PaymentType = 'class_fee' | 'donation' | 'event_fee' | 'refund';
export type PaymentMethod = 'cash' | 'bank_transfer' | 'upi' | 'cheque' | 'other';
export type PaymentRecordStatus = 'completed' | 'pending' | 'failed' | 'refunded';

export interface Payment {
  id: number;
  family_id: number;
  enrollment_id: number | null;
  payment_type: PaymentType;
  amount: number;
  payment_method: PaymentMethod;
  status: PaymentRecordStatus;
  payment_date: string;
  reference_number: string | null;
  notes: string | null;
  recorded_by: number | null;
  family?: Family;
  enrollment?: Enrollment;
  created_at: string;
}

export interface CreatePaymentRequest {
  family_id: number;
  enrollment_id?: number;
  payment_type: PaymentType;
  amount: number;
  payment_method: PaymentMethod;
  payment_date: string;
  reference_number?: string;
  notes?: string;
}

// ─── Group ───────────────────────────────────────────────────────────────────
export type GroupVisibility = 'public' | 'private' | 'invite_only';
export type GroupStatus = 'active' | 'inactive' | 'archived';

export interface Group {
  id: number;
  category_id?: number | null;
  group_name: string;
  display_name?: string | null;
  description: string | null;
  visibility: GroupVisibility;
  status: GroupStatus;
  created_by?: number;
  member_count?: number;
  category?: {
    id: number;
    category_name: string;
    description: string | null;
    status: 'active' | 'inactive';
  } | null;
  created_at: string;
  updated_at: string;
}

export interface GroupMember {
  id: number;
  group_id: number;
  member_id: number;
  joined_at: string;
  status: 'active' | 'left' | 'banned';
  member_role: 'owner' | 'admin' | 'moderator' | 'member';
  member_name: string;
  email?: string | null;
  mobile?: string | null;
}

export interface GroupCategory {
  id: number;
  category_name: string;
  description: string | null;
  status: 'active' | 'inactive';
}

export interface GroupMemberCandidate {
  id: number;
  first_name: string;
  last_name: string;
  email: string | null;
  mobile: string | null;
}

export interface GroupContent {
  id: number;
  group_id: number;
  content_type: 'announcement' | 'poll' | 'event';
  title: string;
  content: string | null;
  status: 'draft' | 'published' | 'archived';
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
  created_at: string;
  vote_count?: number;
  registered_count?: number;
}

// ─── Notification ─────────────────────────────────────────────────────────────
export type NotificationChannel = 'in_app' | 'push' | 'email';
export type NotificationStatus = 'sent' | 'delivered' | 'failed';

export interface Notification {
  id: number;
  sender_id: number | null;
  member_id: number;
  title: string;
  body: string;
  channel: NotificationChannel;
  status: NotificationStatus;
  read_at: string | null;
  sent_at: string;
  member?: MemberProfile;
}

export interface SendNotificationRequest {
  member_ids: number[];
  title: string;
  message: string;
  type: NotificationChannel;
}

export interface BroadcastNotificationRequest {
  target_type: 'batch' | 'group' | 'all_families';
  target_id?: number;
  title: string;
  message: string;
  type: NotificationChannel;
}

// ─── Activity Log ─────────────────────────────────────────────────────────────
export interface ActivityLog {
  id: number;
  actor_id: number | null;
  actor_type: string;
  action: string;
  entity_type: string;
  entity_id: number | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
  actor?: MemberProfile;
}

// ─── Filters ─────────────────────────────────────────────────────────────────
export interface ListParams {
  page?: number;
  per_page?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  [key: string]: unknown;
}
