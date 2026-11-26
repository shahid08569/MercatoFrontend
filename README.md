# Mercato Enterprise Marketplace - Frontend (Angular 22)

MercatoFrontend is the client-side web application built with **Angular 22 (Standalone Architecture)**, **TypeScript**, and **SignalR**. It connects to the Mercato .NET 10 Backend API to deliver dedicated experiences for Customers, Merchants, Affiliates, Platform Partners, and SuperAdmins.

---

## Table of Contents

1. [Frontend Architecture & Integration](#frontend-architecture--integration)
2. [Planned Folder Structure](#planned-folder-structure)
3. [What We Will Build (Module Roadmap)](#what-we-will-build-module-roadmap)
4. [How We Will Implement It (Step-by-Step Execution)](#how-we-will-implement-it-step-by-step-execution)
5. [Local Setup & Running](#local-setup--running)

---

## Frontend Architecture & Integration

```mermaid
flowchart TD
    subgraph Browser["Angular 22 SPA (http://localhost:4200)"]
        UI["Feature Components (Catalog, Cart, Wallet, Chat, Dashboards)"]
        State["Angular Signals & Services"]
        HTTP["HttpClient + Functional Auth Interceptor"]
        WS["@microsoft/signalr HubConnection"]
    end

    subgraph Backend["MercatoAPI (https://localhost:7286)"]
        REST["REST Endpoints (/api/v1/*)"]
        Hub["SignalR ChatHub (/hubs/chat)"]
    end

    UI --> State
    State --> HTTP
    State --> WS
    HTTP -->|"Bearer JWT Token"| REST
    WS -->|"WebSocket + access_token Query"| Hub
```

---

## Planned Folder Structure

```text
src/
├── environments/
│   └── environment.ts               # Backend API & SignalR Hub URLs
└── app/
    ├── core/
    │   ├── guards/                  # authGuard, roleGuard
    │   ├── interceptors/            # authInterceptor (attaches JWT Bearer token)
    │   ├── models/                  # ApiResponse<T>, PagedResult<T>, User, DTO interfaces
    │   └── services/                # AuthService, SignalRService, CurrencyStateService
    ├── shared/
    │   └── components/              # Navbar, Footer, Toast/Alerts, CurrencySwitcher, Loader
    └── features/
        ├── auth/                    # Login, Register, Role-aware redirects
        ├── catalog/                 # B2C, B2B (tiered pricing), C2C marketplace browsing
        ├── cart-checkout/           # Vendor-grouped cart, checkout, Stripe/JazzCash/Easypaisa flow
        ├── orders/                  # Customer order tracking & sub-order breakdown
        ├── wallet/                  # 4-Currency Wallet (PKR, USD, EUR, JPY), top-up & ledger
        ├── chat/                    # WhatsApp-style live SignalR inbox & message thread
        ├── affiliate/               # Referral link generator, vanity code & commission analytics
        ├── merchant-dashboard/      # Store setup, product CRUD, subscription plans, parcel dispatch
        ├── partner-dashboard/       # Territory merchant verification (dynamic permissions)
        └── admin-dashboard/         # Plan management, Partner onboarding, Force-Transfer overrides
```

---

## What We Will Build (Module Roadmap)

### 1. Core Foundation & Security
- **JWT Interceptor & Auth Service**: Automatic attachment of `Bearer` tokens, token storage, Signal-based user session state, and logout handling.
- **Route Guards**: Protect role-specific dashboards (`SuperAdmin`, `PlatformPartner`, `Merchant`, `Affiliate`, `Customer`).

### 2. Public Storefront & Multi-Model Catalog
- Product browsing supporting **B2C**, **B2B Wholesale** (dynamic bulk price tables & MOQ validation), and **C2C Pre-Owned** condition tags.
- Storefront pages and affiliate referral query parameter (`?ref=CODE`) capture and persistence.

### 3. Multi-Vendor Cart & Multi-Gateway Checkout
- Vendor-grouped cart summary displaying per-store subtotals.
- Checkout flow integrating **Stripe**, **JazzCash**, and **Easypaisa** payment initiation and status confirmation.
- Order history displaying split sub-orders and merchant shipping tracking numbers.

### 4. Multi-Currency Escrow Wallet Dashboard
- Live display of `AvailableBalance` and `PendingEscrowBalance` across **PKR**, **USD**, **EUR**, and **JPY**.
- Interactive primary currency switcher calling live Forex backend rates.
- Wallet deposit form and immutable double-entry transaction ledger table.

### 5. Real-Time WhatsApp-Style Chat UI
- Split-pane layout: Inbox conversation list (with unread count badges and last message preview) on the left, live message thread on the right.
- Real-time SignalR integration for incoming messages, live typing indicators, online/offline status dots, read receipts (double blue ticks), message editing, `Delete for Me`, and `Delete for Everyone`.

### 6. Role-Based Governance & Monetization Dashboards
- **Merchant Portal**: Manage store profile, list products (with live subscription limit / B2B feature gating feedback), purchase/upgrade monthly plans via wallet, dispatch sub-orders, and release affiliate commissions.
- **Affiliate Portal**: Register vanity code, generate product/store referral links, and track pending vs. settled commissions.
- **Platform Partner Portal**: Dynamically render UI actions based on permissions granted by SuperAdmin (`CanVerifyMerchants`, etc.) and approve/suspend territory merchants.
- **SuperAdmin Portal**: Create/edit subscription plans, onboard partners, toggle dynamic partner permission checkboxes, and execute commission force-transfers.

---

## How We Will Implement It (Step-by-Step Execution)

1. **Phase A - Core Plumbing**: Install `@microsoft/signalr`, configure `environment.ts`, `ApiResponse<T>` models, `authInterceptor`, and `AuthService`.
2. **Phase B - Layout & Authentication**: Build the responsive navigation shell (with role-aware links and unread chat badge), Login page, and Registration page.
3. **Phase C - Buyer Experience**: Implement Public Catalog, Product Details (with B2B tier table), Vendor-Grouped Cart, Multi-Gateway Checkout, and Order Tracking.
4. **Phase D - Financial & Referral Portals**: Implement the 4-Currency Wallet UI (with Deposit & Switcher) and Affiliate Analytics/Link Generator.
5. **Phase E - Real-Time Chat**: Build the SignalR `ChatHubService` and WhatsApp-style Inbox/Thread UI.
6. **Phase F - Seller & Governance Portals**: Implement Merchant Dashboard (Subscriptions + Product Gating + Orders), Partner Territory Portal, and SuperAdmin Control Center.

---

## Local Setup & Running

1. **Install Dependencies**:
   ```powershell
   npm install
   npm install @microsoft/signalr
   ```

2. **Verify Backend Connection**:
   Ensure `MercatoAPI` is running on `https://localhost:7286` (CORS is pre-configured for `http://localhost:4200`).

3. **Start Angular Development Server**:
   ```powershell
   npm start
   ```
   Navigate to `http://localhost:4200` in your browser.
