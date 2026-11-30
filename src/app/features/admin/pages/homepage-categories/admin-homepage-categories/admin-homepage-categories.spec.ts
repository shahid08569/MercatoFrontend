import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminHomepageCategories } from './admin-homepage-categories';

describe('AdminHomepageCategories', () => {
  let component: AdminHomepageCategories;
  let fixture: ComponentFixture<AdminHomepageCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHomepageCategories],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminHomepageCategories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
