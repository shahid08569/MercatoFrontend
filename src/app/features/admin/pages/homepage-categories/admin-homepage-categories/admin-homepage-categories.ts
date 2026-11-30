import { Component,ElementRef, OnInit, inject, signal,viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminCategoryDto, CategoryService } from '../../../../../core/services/category.service';

@Component({
  selector: 'app-admin-homepage-categories',
  imports: [FormsModule],
  templateUrl: './admin-homepage-categories.html',
  styleUrl: './admin-homepage-categories.scss'
})
export class AdminHomepageCategories implements OnInit {
  private readonly categoryService = inject(CategoryService);
  
  readonly categories = signal<AdminCategoryDto[]>([]);
  readonly isLoading = signal(false);
  readonly statusMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);
  readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');
  
  // Create / Edit Form State
  readonly editingId = signal<string | null>(null);
  readonly categoryName = signal('');
  readonly selectedFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.isLoading.set(true);
    this.categoryService.getAllForAdmin().subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success && res.data) {
          this.categories.set(res.data);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Failed to load categories.');
      }
    });
  }

  resolveImg(url?: string | null): string | null {
    return this.categoryService.resolveImageUrl(url);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedFile.set(file);
    if (file) {
      this.previewUrl.set(URL.createObjectURL(file));
    }
  }

  startEdit(cat: AdminCategoryDto): void {
    this.editingId.set(cat.id);
    this.categoryName.set(cat.name);
    this.selectedFile.set(null);
    this.previewUrl.set(this.resolveImg(cat.imageUrl));
  }

  resetForm(): void {
    this.editingId.set(null);
    this.categoryName.set('');
    this.selectedFile.set(null);
    const inputEl = this.fileInput()?.nativeElement;
    if (inputEl) {
      inputEl.value = '';
    }
  }

  saveCategory(): void {
    const name = this.categoryName().trim();
    if (!name) return;

    this.errorMessage.set(null);
    this.statusMessage.set(null);

    const formData = new FormData();
    formData.append('name', name);
    const file = this.selectedFile();
    if (file) {
      formData.append('image', file);
    }

    const editId = this.editingId();
    const req$ = editId
      ? this.categoryService.updateCategory(editId, formData)
      : this.categoryService.createCategory(formData);

    req$.subscribe({
      next: (res) => {
        if (res.success) {
          this.statusMessage.set(editId ? 'Category updated successfully.' : 'Category created successfully.');
          this.resetForm();
          this.loadAll();
        } else {
          this.errorMessage.set(res.error ?? 'Operation failed.');
        }
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.error ?? 'Could not save category.');
      }
    });
  }

  toggleLanding(cat: AdminCategoryDto): void {
    this.categoryService.toggleShowOnLanding(cat.id).subscribe({
      next: (res) => {
        if (res.success) {
          this.categories.update((list) =>
            list.map((c) => (c.id === cat.id ? { ...c, showOnLanding: res.data ?? !c.showOnLanding } : c))
          );
        }
      }
    });
  }

  toggleActive(cat: AdminCategoryDto): void {
    this.categoryService.toggleActive(cat.id).subscribe({
      next: (res) => {
        if (res.success) {
          this.categories.update((list) =>
            list.map((c) => (c.id === cat.id ? { ...c, isActive: res.data ?? !c.isActive } : c))
          );
        }
      }
    });
  }

  deleteCategory(cat: AdminCategoryDto): void {
    this.errorMessage.set(null);
    this.categoryService.deleteCategory(cat.id).subscribe({
      next: (res) => {
        if (res.success) {
          this.statusMessage.set(`Deleted "${cat.name}".`);
          this.loadAll();
        } else {
          this.errorMessage.set(res.error ?? 'Cannot delete category.');
        }
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.error ?? 'Cannot delete category with linked products.');
      }
    });
  }
}