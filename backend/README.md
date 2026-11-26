# absolutecinema Backend (Phase 2 Scaffold)

Clean layered REST API structure designed to match the contracts in `../shared/types/` and the frontend service clients in `../frontend/src/services/api/`.

## Layers
- `src/config/` — environment variables, database & third-party TMDB/payment config
- `src/routes/` — Express/Fastify HTTP route definitions (`/api/v1/*`)
- `src/controllers/` — HTTP request validation & response formatting (`ApiResponse<T>`)
- `src/services/` — Business logic & external provider integration
- `src/models/` — Domain entities & ORM schemas (User, Media, Season, Episode, Review, Subscription, SupportTicket)
- `src/middlewares/` — Auth verification & centralized error handling

## Planned Endpoints
- `GET /api/v1/catalog/home`
- `GET /api/v1/catalog/movies-shows`
- `GET /api/v1/movies/:id`
- `GET /api/v1/shows/:id`
- `GET /api/v1/search?q=`
- `POST /api/v1/media/:id/reviews`
- `GET /api/v1/subscriptions/plans`
- `GET /api/v1/subscriptions/comparison`
- `POST /api/v1/subscriptions/checkout`
- `GET /api/v1/support/faqs`
- `POST /api/v1/support/tickets`
