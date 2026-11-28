import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';
import { SiteConfigService } from '../../../../core/services/site-config.service';

@Component({
  selector: 'app-category-strip',
  imports: [RouterLink],
  templateUrl: './category-strip.html',
  styleUrl: './category-strip.scss'
})
export class CategoryStrip implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly siteConfig = inject(SiteConfigService);

  readonly categories = this.categoryService.categories;
  readonly cfg = this.siteConfig.config;

  ngOnInit(): void {
    this.categoryService.loadCategories();
  }
}