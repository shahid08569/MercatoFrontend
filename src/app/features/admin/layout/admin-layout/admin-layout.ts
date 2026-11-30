import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { SiteConfigService } from '../../../../core/services/site-config.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss'
})
export class AdminLayout {
  readonly auth = inject(AuthService);
  readonly siteConfig = inject(SiteConfigService);

  readonly cfg = this.siteConfig.config;
  readonly sidebarCollapsed = signal(false);
  readonly openDropdown = signal<string | null>('homepage');
  readonly isDarkMode = signal(localStorage.getItem('mercato_admin_dark') === 'true');

  toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  toggleDropdown(key: string): void {
    this.openDropdown.update((curr) => (curr === key ? null : key));
  }

  toggleDarkMode(): void {
    this.isDarkMode.update((v) => {
      const next = !v;
      localStorage.setItem('mercato_admin_dark', String(next));
      return next;
    });
  }
}