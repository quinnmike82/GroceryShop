# Testing

## Test Framework

- **Vitest** for unit tests (fast, Vite-based)
- **React Testing Library** for component tests
- **@testing-library/jest-dom** for DOM assertions

## Running Tests

```bash
# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Watch mode (re-runs on file changes)
npm run test:watch
```

## What's Tested

### Unit Tests

#### `tests/unit/utils.test.ts`
- `formatPrice()` — currency formatting
- `calculateCartTotal()` — sum of cart items
- `calculateSubtotal()` — single line item calculation
- `slugify()` — text to URL slug conversion
- `getStatusLabel()` — order status display labels
- `getStatusColor()` — status badge color classes
- `clamp()` — number range clamping
- `cn()` — class name joining

#### `tests/unit/validators.test.ts`
- Checkout form validation (valid data, short name, invalid phone, pickup vs delivery)
- Address requirement for delivery orders
- Product form validation (valid data, invalid slug, negative price)
- Order status validation

#### `tests/unit/cart-store.test.ts`
- Empty cart initial state
- Adding items
- Incrementing quantity for duplicate items
- Adding different items
- Removing items
- Updating quantity
- Auto-remove when quantity reaches 0
- Clearing cart
- Item count calculation
- Selector-based total quantity calculation (`selectCartItemCount`)
- Count transitions for add/increment/decrement/remove/clear
- Total price calculation

#### `tests/unit/cart-badge.test.tsx`
- Desktop/mobile badge hidden for empty cart
- Desktop/mobile badge shown when count > 0
- Badge shows total quantity (not distinct item count)
- Badge caps large counts at `99+`
- Badge reflects restored cart state on load (simulated hydrated state)

## Test Coverage Boundaries

Tests cover:
- All utility functions
- All Zod validation schemas
- Cart store logic (add, remove, update, clear, totals)

Tests do NOT cover (v1 limitations):
- Server components rendering (requires app-level integration test)
- Supabase database interactions (requires live database)
- Admin authentication flow (requires Supabase Auth)
- Full checkout flow end-to-end (requires running server + database)
- CSS/visual regression

## End-to-End Testing

E2E tests with Playwright are planned for v2. For v1, the following was manually verified:
- Home page loads and shows categories/products
- Shop page filters and sorts work
- Product detail page displays correctly
- Cart add/remove/quantity update works
- Checkout form validation shows errors
- Admin login page renders

## Static Quality Checks

```bash
# Lint
npm run lint

# TypeScript type checking
npm run typecheck

# Format check
npm run format
```
