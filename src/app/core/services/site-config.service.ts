import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/environment';
import { ApiResponse } from '../models/api-response.model';
export interface HeroSlideConfig {
  id: string;
  titleMain: string;
  titleAccent: string;
  description: string;
  ctaText: string;
  ctaRoute: string;
  tagline: string;
  imageUrl: string;
  price: string;
  oldPrice: string;
  variants: string[];
  promoTag: string;
  promoBadge: string;
  promoTitle: string;
  promoRoute: string;
  bgGradient: string; // 'auto' (extracts from image) OR custom Admin Panel gradient
}
export interface SiteConfig {
  brandName: string;
  logoUrl: string;
  topBarTagline: string;
  sellCtaText: string;
  currencyLabel: string;
  supportedCurrencies: string[];
  searchPlaceholder: string;
  searchButtonText: string;
  loginTitle: string;
  loginSubtitle: string;
  registerTitle: string;
  registerSubtitle: string;
  navLabels: {
    allProducts: string;
    b2c: string;
    b2b: string;
    c2c: string;
    wallet: string;
    orders: string;
    chat: string;
    cart: string;
    login: string;
    register: string;
    logout: string;
    merchantPortal: string;
    affiliatePortal: string;
    partnerPortal: string;
    superAdminPortal: string;
  };
    authUi: {
    heroBadge: string;
    heroTitle: string;
    heroDescription: string;
    heroPills: string[];
    loginHeading: string;
    loginSubheading: string;
    loginBtn: string;
    loginLoadingBtn: string;
    registerHeading: string;
    registerSubheading: string;
    registerBtn: string;
    registerLoadingBtn: string;
    fullNameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    noAccountText: string;
    createAccountLink: string;
    hasAccountText: string;
    signInLink: string;
    confirmPasswordLabel: string;
    errors: {
      fullNameRequired: string;
      fullNameMin: string;
      emailRequired: string;
      emailInvalid: string;
      passwordRequired: string;
      passwordMin: string;
      confirmPasswordRequired: string;
      passwordMismatch: string;
    };
  };
    heroUi: {
    selectVariantLabel: string;
    claimDealText: string;
    nextLabel: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    website: string;
  };
  heroSlides: HeroSlideConfig[];
  categoryUi: {
    heading: string;
    viewAllText: string;
    shopNowText: string;
  };
}

@Injectable({ providedIn: 'root' })
export class SiteConfigService {
  private readonly http = inject(HttpClient);

  // Dynamic signal: updated from Backend SuperAdmin Panel when available
  private readonly _config = signal<SiteConfig>({
    brandName: 'Mercato',
    logoUrl: 'mercato-logo.png',
    topBarTagline: 'Multi-Vendor B2C • B2B Wholesale • C2C Pre-Owned',
    sellCtaText: 'Sell on Mercato',
    currencyLabel: 'Currency:',
    supportedCurrencies: ['PKR', 'USD', 'EUR', 'JPY'],
    searchPlaceholder: 'Search products, stores...',
    searchButtonText: 'Go',
    loginTitle: 'Sign in to Mercato',
    loginSubtitle: 'Access B2C, B2B, Wallet & Live Chat',
    registerTitle: 'Create Mercato Account',
    registerSubtitle: 'Join the multi-vendor marketplace',
    navLabels: {
      allProducts: 'All Products',
      b2c: 'B2C Retail',
      b2b: 'B2B Wholesale',
      c2c: 'C2C Pre-Owned',
      wallet: 'Wallet',
      orders: 'Orders',
      chat: 'Chat',
      cart: 'Cart',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      merchantPortal: 'Merchant Portal',
      affiliatePortal: 'Affiliate Portal',
      partnerPortal: 'Partner Portal',
      superAdminPortal: 'SuperAdmin'
    },  
     authUi: {
      heroBadge: 'Enterprise',
      heroTitle: 'Mercato Marketplace',
      heroDescription: 'Multi-vendor shopping, live 4-currency escrow wallet, and real-time seller chat in one place.',
      heroPills: ['B2C & B2B', 'PKR / USD / EUR / JPY'],
      loginHeading: 'Welcome Back',
      loginSubheading: 'Sign in to access your marketplace account',
      loginBtn: 'Sign In',
      loginLoadingBtn: 'Signing in...',
      registerHeading: 'Create Account',
      registerSubheading: 'Join the multi-vendor marketplace today',
      registerBtn: 'Register',
      registerLoadingBtn: 'Creating account...',
      fullNameLabel: 'Full Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      noAccountText: 'New to Mercato?',
      createAccountLink: 'Create an account',
      hasAccountText: 'Already have an account?',
      signInLink: 'Sign in',
    confirmPasswordLabel: 'Confirm Password',
      errors: {
        fullNameRequired: 'Full name is required.',
        fullNameMin: 'Full name must be at least 2 characters.',
        emailRequired: 'Email address is required.',
        emailInvalid: 'Please enter a valid email address.',
        passwordRequired: 'Password is required.',
        passwordMin: 'Password must be at least 6 characters.',
        confirmPasswordRequired: 'Please confirm your password.',
        passwordMismatch: 'Passwords do not match.',    
      }
    },
        heroUi: {
      selectVariantLabel: 'Select Variant',
      claimDealText: 'Claim Deal',
      nextLabel: 'NEXT >'
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      website: 'https://mercato.local'
    },
    heroSlides: [
      {
        id: 'slide-1',
        titleMain: 'Stand out',
        titleAccent: 'without trying',
        description: 'Verified store drop with Escrow buyer protection & fast shipping.',
        ctaText: 'Get the look',
        ctaRoute: '/catalog',
        tagline: 'Confidence, wrapped in warmth',
        imageUrl: 'mercato-logo.png',
        price: '$24',
        oldPrice: '$100',
        variants: ['36', '38', '40'],
        promoTag: 'Limited Offer',
        promoBadge: 'VIP',
        promoTitle: 'Use code MERCATO40 for 40% Off',
        promoRoute: '/catalog',
        bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #eef4fa 50%, #cbf3f0 100%)'
      },
      {
        id: 'slide-2',
        titleMain: 'Flagship power',
        titleAccent: 'in your hand',
        description: 'Wholesale bulk tiers & retail pricing with live multi-currency.',
        ctaText: 'Shop flagship',
        ctaRoute: '/catalog',
        tagline: 'Speed meets precision',
          imageUrl: 'mercato-logo.png',
        price: '$699',
        oldPrice: '$899',
        variants: ['128G', '256G', '512G'],
        promoTag: 'Limited Offer',
        promoBadge: 'B2B',
        promoTitle: 'B2B Bulk Lot: Save 25% on 10+ Units',
        promoRoute: '/catalog',
        bgGradient: 'linear-gradient(135deg, #cbf3f0 0%, #ecfeff 50%, #d1fae5 100%)'
      },
      {
        id: 'slide-3',
        titleMain: 'Pure studio',
        titleAccent: 'zero noise',
        description: 'Inspected pre-owned & brand new audio gear ready to ship.',
        ctaText: 'Grab the deal',
        ctaRoute: '/catalog',
        tagline: 'Silence the noise around you',
        imageUrl: 'mercato-logo.png',
        price: '$79',
        oldPrice: '$149',
        variants: ['BLK', 'TEAL', 'AMBR'],
        promoTag: 'Limited Offer',
        promoBadge: 'C2C',
        promoTitle: 'Free Express Delivery on Audio Gear',
        promoRoute: '/catalog',
        bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 50%, #fde68a 100%)'
      }
    ],
     categoryUi: {
      heading: 'What are you shopping for today?',
      viewAllText: 'View All',
      shopNowText: 'Shop now'
    }
  });

  


  readonly config = this._config.asReadonly();

  // Fetches dynamic labels & branding from Backend SuperAdmin CMS endpoint
  loadFromBackend(): void {
    this.http
      .get<ApiResponse<Partial<SiteConfig>>>(`${environment.apiUrl}/public/site-settings`)
      .subscribe({
        next: (res) => {
          if (res.success && res.data) {
            this._config.update((current) => ({
              ...current,
              ...res.data,
              navLabels: { ...current.navLabels, ...(res.data?.navLabels ?? {}) },
              authUi: { ...current.authUi, ...(res.data?.authUi ?? {}) }
            }));
          }
        },
        error: () => {
          // Falls back cleanly until SuperAdmin settings endpoint is configured
        }
      });
  }
}