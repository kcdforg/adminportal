import { Component, computed, ElementRef, HostListener, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';
import { ADMIN_NAV_SECTIONS, SidebarComponent } from '../sidebar/sidebar.component';
import { AuthService } from '../../core/services/auth.service';
import { authStore } from '../../core/store/auth.store';
import { AppIconComponent } from '../../shared/components/icon/app-icon.component';

const SIDEBAR_COLLAPSE_KEY = 'kcdf_admin_sidebar_collapsed';
const THEME_KEY = 'kcdf_admin_theme';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, AppIconComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  @ViewChild('userMenuContainer') private readonly userMenuContainer?: ElementRef<HTMLElement>;

  readonly user = authStore.user;
  readonly adminRole = authStore.adminRole;
  readonly mobileNavOpen = signal(false);
  readonly sidebarCollapsed = signal(this.readSidebarCollapsed());
  readonly darkMode = signal(this.readInitialDarkMode());
  readonly userMenuOpen = signal(false);

  readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly breadcrumb = computed(() => {
    const url = (this.currentUrl() || '/dashboard').split('?')[0];
    for (const section of ADMIN_NAV_SECTIONS) {
      for (const item of section.items) {
        if (url === item.route || url.startsWith(`${item.route}/`)) {
          return {
            section: section.title && section.title !== item.label ? section.title : null,
            page: item.label,
          };
        }
      }
    }
    return { section: null, page: 'KCDF Admin Portal' };
  });

  constructor() {
    this.applyDarkClass(this.darkMode());
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.userMenuOpen()) return;
    const container = this.userMenuContainer?.nativeElement;
    if (container && !container.contains(event.target as Node)) {
      this.userMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.userMenuOpen()) {
      this.userMenuOpen.set(false);
    }
    if (this.mobileNavOpen()) {
      this.mobileNavOpen.set(false);
    }
  }

  toggleMobileNav(): void {
    this.mobileNavOpen.update(open => !open);
  }

  closeMobileNav(): void {
    this.mobileNavOpen.set(false);
  }

  toggleSidebarCollapse(): void {
    this.sidebarCollapsed.update(collapsed => {
      const next = !collapsed;
      try {
        localStorage.setItem(SIDEBAR_COLLAPSE_KEY, String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }

  toggleDarkMode(): void {
    this.darkMode.update(isDark => {
      const next = !isDark;
      this.applyDarkClass(next);
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update(open => !open);
  }

  userInitials(): string {
    const user = this.user();
    const initials = `${user?.first_name?.[0] ?? ''}${user?.last_name?.[0] ?? ''}`.trim();
    return initials || 'KC';
  }

  roleLabel(): string {
    const role = this.adminRole();
    const labels: Record<string, string> = {
      super_admin: 'Super Admin',
      program_manager: 'Program Manager',
      accounts: 'Accounts',
      readonly: 'Read Only',
    };
    return role ? (labels[role] ?? role) : '';
  }

  logout(): void {
    this.userMenuOpen.set(false);
    this.authService.logout().subscribe({
      error: () => {
        this.authService.clearAuth();
      }
    });
  }

  private readSidebarCollapsed(): boolean {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private readInitialDarkMode(): boolean {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  }

  private applyDarkClass(isDark: boolean): void {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark);
    }
  }
}
