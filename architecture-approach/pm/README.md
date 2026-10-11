# pm

A small pnpm workspace demonstrating a monorepo architecture: shared packages consumed by multiple independent apps.

## Structure

```
pm/
├── apps/
│   ├── store/        # prints products with formatted prices
│   └── dashboard/     # prints products with a 10% discount applied, timestamped via dayjs
└── packages/
    ├── products/      # @architecture-approach/products — product catalog (getProducts)
    └── money/         # @architecture-approach/money — price formatting/discount helpers
```

- **apps/store** — depends on `@architecture-approach/products` and `@architecture-approach/money`. Run with `pnpm run start:store`.
- **apps/dashboard** — depends on the same two packages plus `dayjs`. Run with `pnpm run start:dashboard`.
- **packages/products** — exposes `getProducts()`, which returns a hardcoded product list with prices formatted via `@architecture-approach/money`.
- **packages/money** — exposes `formatPrice(price)` and `applyDiscount(amount, percent)`.

Packages are linked across the workspace via `workspace:*` dependencies (see `pnpm-workspace.yaml`), so changes in `packages/*` are picked up immediately by both apps without publishing.

## Usage

```bash
pnpm install
pnpm run start:store
pnpm run start:dashboard
```
