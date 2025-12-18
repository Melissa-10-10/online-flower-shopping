# Online Flower Shopping – Project Kit

## Problem and scope
- Customers want to browse bouquets, customize notes, and schedule deliveries.
- Florists manage inventory and orders; admins oversee catalog and promos.

## Proposed solution
- Web app with catalog browsing, cart/checkout, delivery scheduling, and order tracking.
- REST API for orders/catalog; future payment provider webhook.

## Diagrams to include (pick any three)
- Activity: Browse → View → Add to cart → Checkout → Payment → Confirmation.
- Data flow: Client → API → Services (catalog, cart, order, delivery, notification) → DB; Payment provider → webhook → API; Notification service → email/SMS.
- Sequence: Place Order — UI → OrderController → OrderService → PaymentGateway (mock) → Inventory → Notification.

## Architecture and pattern
- Layered: routes/controllers → services → repositories → data source.
- Repository pattern in `src/repositories` to abstract persistence (currently in-memory, swap for Postgres later).
- Potential Strategy pattern for delivery pricing/discount rules.

## Testing plan
- Unit: pricing, availability, repository behavior (with in-memory DB).
- Integration/API: create order (201), validation errors (400), list orders (200).
- UI smoke: render catalog, add/remove cart items, compute total, checkout button visible.
- Tools: Jest + Supertest (API) and React Testing Library (UI) when you expand.

## Docker
- `docker-compose up --build` runs api (port 4000), web (5173), and Postgres (5432).
- Backend Dockerfile builds TypeScript then runs production server.
- Frontend Dockerfile builds static assets and serves via `serve`.

## Version control
- Use Git/GitHub. Suggested branches: `feat/api`, `feat/web`, `chore/devops`.
- Ignore secrets; use `.env` and never commit it.

## Next steps
- Replace in-memory storage with Postgres via Prisma/TypeORM or pg client.
- Add payment provider mock + webhook endpoint.
- Add CI lint/test workflow.





