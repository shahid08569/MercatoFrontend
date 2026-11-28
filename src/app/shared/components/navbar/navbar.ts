import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SiteConfigService } from '../../../core/services/site-config.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar implements OnInit {
  readonly auth = inject(AuthService);
  readonly siteConfig = inject(SiteConfigService);
  private readonly router = inject(Router);

  readonly cfg = this.siteConfig.config;
  readonly selectedCurrency = signal<string>('PKR');
  readonly searchQuery = signal('');

  ngOnInit(): void {
    this.siteConfig.loadFromBackend();
  }

  onSearch(): void {
    const query = this.searchQuery().trim();
    this.router.navigate(['/'], {
      queryParams: query ? { search: query } : {}
    });
  }

  onCurrencyChange(currency: string): void {
    if (this.cfg().supportedCurrencies.includes(currency)) {
      this.selectedCurrency.set(currency);
    }
  }
}