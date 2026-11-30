import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/environment';
import { ApiResponse } from '../models/api-response.model';

export interface BackendCategoryDto {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  parentCategoryId?: string | null;
  productCount: number;
}

export interface MarketplaceCategory {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  itemCountLabel: string;
  accentBg: string;
  accentText: string;
  iconPath: string;
}

// AdminCategoryDto interface (BackendCategoryDto ke neeche add karein):
export interface AdminCategoryDto {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  parentCategoryId?: string | null;
  isActive: boolean;
  showOnLanding: boolean;
  productCount: number;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);

  private readonly _categories = signal<MarketplaceCategory[]>([]);
  private readonly _isLoading = signal(false);

  readonly categories = this._categories.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  private readonly accents = [
    { bg: 'bg-frozen-water', text: 'text-teal-900' },
    { bg: 'bg-honey-bronze/35', text: 'text-amber-950' },
    { bg: 'bg-slate-200/70', text: 'text-slate-800' },
    { bg: 'bg-amber-glow/20', text: 'text-amber-glow' }
  ];

  private readonly defaultIconPath = 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z';

  // Loads live categories directly from SQL Server via /api/v1/categories
  loadCategories(): void {
    this._isLoading.set(true);
    const backendBaseUrl = environment.apiUrl.replace('/api/v1', '');

    this.http
      .get<ApiResponse<BackendCategoryDto[]>>(`${environment.apiUrl}/categories`)
      .subscribe({
        next: (res) => {
          this._isLoading.set(false);
          if (res.success && res.data) {
            const mapped = res.data.map((cat, idx) => {
              const palette = this.accents[idx % this.accents.length];
              const fullImageUrl = cat.imageUrl
                ? (cat.imageUrl.startsWith('http') ? cat.imageUrl : `${backendBaseUrl}${cat.imageUrl}`)
                : null;

              return {
                id: cat.id,
                name: cat.name,
                slug: cat.slug,
                imageUrl: fullImageUrl,
                itemCountLabel: `${cat.productCount} items`,
                accentBg: palette.bg,
                accentText: palette.text,
                iconPath: this.defaultIconPath
              };
            });
            this._categories.set(mapped);
          }
        },
        error: () => {
          this._isLoading.set(false);
          this._categories.set([]);
        }
      });
  }

  // Admin-specific methods for category management
    getAllForAdmin() {
    return this.http.get<ApiResponse<AdminCategoryDto[]>>(`${environment.apiUrl}/categories/admin`);
  }

  createCategory(formData: FormData) {
    return this.http.post<ApiResponse<AdminCategoryDto>>(`${environment.apiUrl}/categories`, formData);
  }

  updateCategory(id: string, formData: FormData) {
    return this.http.put<ApiResponse<AdminCategoryDto>>(`${environment.apiUrl}/categories/${id}`, formData);
  }

  toggleShowOnLanding(id: string) {
    return this.http.patch<ApiResponse<boolean>>(`${environment.apiUrl}/categories/${id}/toggle-landing`, {});
  }

  toggleActive(id: string) {
    return this.http.patch<ApiResponse<boolean>>(`${environment.apiUrl}/categories/${id}/toggle`, {});
  }

  deleteCategory(id: string) {
    return this.http.delete<ApiResponse<boolean>>(`${environment.apiUrl}/categories/${id}`);
  }

  resolveImageUrl(imageUrl?: string | null): string | null {
    if (!imageUrl) return null;
    const base = environment.apiUrl.replace('/api/v1', '');
    return imageUrl.startsWith('http') ? imageUrl : `${base}${imageUrl}`;
  }
}