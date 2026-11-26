# absolutecinema

Modern streaming web platform built with **React + TypeScript + Vite + Tailwind CSS v4**, structured with clean frontend, shared contract, and backend separation so the backend can be implemented without refactoring frontend UI code.

## Workspace Architecture

```text
absolutecinema/
├── frontend/               # React + TypeScript + Tailwind CSS v4 SPA
│   ├── public/assets/
│   │   ├── brand/          # absolutecinema brand logos & watermark
│   │   └── figma/          # Local static icons & imagery
│   └── src/
│       ├── app/            # Router & App providers
│       ├── components/     # Reusable domain & UI components
│       ├── config/         # Environment configuration (API URL, mock switch)
│       ├── hooks/          # Data fetching & carousel hooks
│       ├── layouts/        # Page shell (Navbar, CtaBanner, Footer)
│       ├── pages/          # 6 route pages (Home, Movies & Shows, Movie Detail, Show Detail, Support, Subscriptions)
│       ├── services/
│       │   ├── api/        # Backend-ready REST client modules
│       │   └── mock/       # Local mock data adapters for FE-first development
│       └── styles/         # Tailwind v4 design tokens & utility gradients
├── shared/                 # Single source of truth DTOs shared by FE & BE
│   └── types/
│       ├── api.ts
│       ├── media.ts
│       ├── subscription.ts
│       ├── support.ts
│       └── index.ts
└── backend/                # Clean Express/TypeScript architectural scaffold for Phase 2
    └── src/
        ├── config/
        ├── controllers/
        ├── middlewares/
        ├── models/
        ├── routes/
        └── services/
```

## Quick Start (Frontend)

```bash
npm run dev
```

Other scripts:
- `npm run build` — production Vite build (`frontend/dist`)
- `npm run typecheck` — strict TypeScript check across `frontend` and `shared`
- `npm run preview` — preview production build locally

## Environment Variables (`frontend/.env`)

- `VITE_API_BASE_URL` — Backend API base URL (default: `http://localhost:4000/api/v1`)
- `VITE_USE_MOCK_API` — Set to `"false"` to switch from local mock data to live backend REST endpoints (default: `"true"`)

## REST API Contract (FE ↔ BE)

| Domain | Method & Path | Response Type |
| --- | --- | --- |
| Catalog | `GET /api/v1/catalog/home` | `ApiResponse<CatalogHomeData>` |
| Catalog | `GET /api/v1/catalog/movies-shows` | `ApiResponse<MoviesAndShowsCatalog>` |
| Media Detail | `GET /api/v1/movies/:id` | `ApiResponse<MediaDetail>` |
| Media Detail | `GET /api/v1/shows/:id` | `ApiResponse<MediaDetail>` |
| Search | `GET /api/v1/search?q=` | `ApiResponse<MediaCardItem[]>` |
| Reviews | `POST /api/v1/media/:id/reviews` | `ApiResponse<ReviewItem>` |
| Subscriptions | `GET /api/v1/subscriptions/plans` | `ApiResponse<SubscriptionPlan[]>` |
| Subscriptions | `GET /api/v1/subscriptions/comparison` | `ApiResponse<PlanComparisonRow[]>` |
| Subscriptions | `POST /api/v1/subscriptions/checkout` | `ApiResponse<{ checkoutId: string; status: string }>` |
| Support | `GET /api/v1/support/faqs` | `ApiResponse<FaqItem[]>` |
| Support | `POST /api/v1/support/tickets` | `ApiResponse<SupportTicketResponse>` |
