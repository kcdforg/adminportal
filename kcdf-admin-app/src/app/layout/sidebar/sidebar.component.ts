import { Component, computed, EventEmitter, inject, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';
import { authStore } from '../../core/store/auth.store';
import { AdminRole } from '../../core/models';
import { AppIconComponent } from '../../shared/components/icon/app-icon.component';

export interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles: AdminRole[];
  extraPrefixes?: string[];
}

export interface NavSection {
  title: string | null;
  items: NavItem[];
}

export const ADMIN_NAV_SECTIONS: readonly NavSection[] = [
  {
    title: null,
    items: [
      { label: 'Dashboard', icon: 'dashboard', route: '/dashboard', roles: ['super_admin', 'program_manager', 'accounts', 'readonly'] },
    ],
  },
  {
    title: 'Members',
    items: [
      { label: 'Families', icon: 'family_restroom', route: '/families', roles: ['super_admin', 'program_manager', 'accounts', 'readonly'] },
      { label: 'Members', icon: 'people', route: '/members', roles: ['super_admin', 'program_manager', 'accounts', 'readonly'] },
      { label: 'Trainers', icon: 'school', route: '/trainers', roles: ['super_admin', 'program_manager'] },
    ],
  },
  {
    title: 'Courses',
    items: [
      { label: 'Courses', icon: 'auto_stories', route: '/programs', roles: ['super_admin', 'program_manager'] },
      { label: 'Batches', icon: 'groups', route: '/batches', roles: ['super_admin', 'program_manager'] },
      { label: 'Enrollments', icon: 'assignment', route: '/enrollments', roles: ['super_admin', 'program_manager', 'accounts'] },
    ],
  },
  {
    title: 'Groups',
    items: [
      { label: 'Groups', icon: 'forum', route: '/groups', roles: ['super_admin'] },
      { label: 'Notifications', icon: 'notifications', route: '/notifications', roles: ['super_admin', 'program_manager'] },
    ],
  },
  {
    title: 'Payments',
    items: [
      { label: 'Payments', icon: 'payments', route: '/payments', roles: ['super_admin', 'accounts'] },
    ],
  },
  {
    title: 'Reports',
    items: [
      { label: 'Attendance Report', icon: 'fact_check', route: '/reports/attendance', roles: ['super_admin', 'program_manager', 'readonly'] },
      { label: 'Payment Report', icon: 'receipt_long', route: '/reports/payments', roles: ['super_admin', 'accounts', 'readonly'] },
      { label: 'Enrollment Report', icon: 'bar_chart', route: '/reports/enrollments', roles: ['super_admin', 'program_manager', 'accounts', 'readonly'] },
      { label: 'Audit Logs', icon: 'manage_search', route: '/audit-logs', roles: ['super_admin'] },
    ],
  },
];

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, AppIconComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  private readonly router = inject(Router);

  @Input() mobileNavOpen = false;
  @Input() collapsed = false;
  @Output() readonly navigate = new EventEmitter<void>();
  @Output() readonly toggleCollapse = new EventEmitter<void>();

  readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly visibleSections = computed(() => {
    const role = authStore.adminRole();
    if (!role) return [];
    return ADMIN_NAV_SECTIONS
      .map(section => ({
        ...section,
        items: section.items.filter(item => item.roles.includes(role))
      }))
      .filter(section => section.items.length > 0);
  });

  isActive(item: NavItem): boolean {
    const url = (this.currentUrl() || '').split('?')[0];
    if (item.route === '/dashboard') {
      return url === '/dashboard' || url === '/';
    }
    if (url === item.route || url.startsWith(`${item.route}/`)) {
      return true;
    }
    return item.extraPrefixes?.some(prefix => url === prefix || url.startsWith(`${prefix}/`)) ?? false;
  }
}
