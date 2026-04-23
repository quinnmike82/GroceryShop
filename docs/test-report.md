# Test Report — FreshMarket V1 MVP

**Date:** 2026-04-22
**Environment:** Node.js v24.14.1, Windows 11
**Test Runner:** Vitest 3.2.4 (environment: node)

---

## Summary

| Metric         | Result         |
| -------------- | -------------- |
| Test Files     | 4 passed (4)   |
| Tests          | 50 passed (50) |
| Typecheck      | 0 errors       |
| Build          | Success        |
| Duration       | 6.36s          |

---

## Test Suites

### 1. `tests/unit/utils.test.ts` — 22 tests ✅

| Group               | Tests | Status |
| ------------------- | ----- | ------ |
| formatPrice          | 4     | ✅     |
| calculateSubtotal    | 2     | ✅     |
| calculateCartTotal   | 3     | ✅     |
| slugify              | 4     | ✅     |
| formatDate           | 2     | ✅     |
| getStatusLabel       | 3     | ✅     |
| getStatusColor       | 2     | ✅     |
| clamp                | 2     | ✅     |

### 2. `tests/unit/cart-store.test.ts` — 13 tests ✅

| Test Case                            | Status |
| ------------------------------------ | ------ |
| starts with empty cart                                 | ✅     |
| adds an item to cart                                   | ✅     |
| increments quantity (same item)                        | ✅     |
| adds different items separately                        | ✅     |
| removes an item from cart                              | ✅     |
| updates item quantity                                  | ✅     |
| removes item when quantity set to 0                    | ✅     |
| clears the cart                                        | ✅     |
| calculates item count correctly                        | ✅     |
| selector returns 0 for empty cart                      | ✅     |
| selector sums mixed quantities correctly               | ✅     |
| count updates for add/increment/decrement/remove/clear| ✅     |
| calculates total correctly                             | ✅     |

> **Note:** Zustand persist middleware logs "Unable to update item" warnings in Node environment (no localStorage). This is expected and harmless.

### 3. `tests/unit/validators.test.ts` — 11 tests ✅

| Group                     | Tests | Status |
| ------------------------- | ----- | ------ |
| checkoutSchema            | 3     | ✅     |
| checkoutWithAddressSchema | 3     | ✅     |
| productSchema             | 3     | ✅     |
| orderStatusSchema         | 2     | ✅     |

### 4. `tests/unit/cart-badge.test.tsx` — 4 tests ✅

| Group                      | Tests | Status |
| -------------------------- | ----- | ------ |
| empty cart badge hidden    | 1     | ✅     |
| mixed quantity badge value | 1     | ✅     |
| badge cap at `99+`         | 1     | ✅     |
| restored state on load     | 1     | ✅     |

---

## TypeScript Type Check

```
npx tsc --noEmit
# Exit code: 0 — no errors
```

---

## Production Build

```
npx next build
```

```
▲ Next.js 16.2.4 (Turbopack)
✓ Compiled successfully in 10.4s
✓ Finished TypeScript in 12.3s
✓ Collecting page data using 13 workers in 3.4s
✓ Generating static pages (13/13) in 1699ms
✓ Finalizing page optimization in 4.6s
```

### Routes Generated

| Route                       | Type    |
| --------------------------- | ------- |
| `/`                         | Dynamic |
| `/_not-found`               | Static  |
| `/admin`                    | Dynamic |
| `/admin/login`              | Static  |
| `/admin/orders`             | Dynamic |
| `/admin/orders/[id]`        | Dynamic |
| `/admin/products`           | Dynamic |
| `/admin/products/[id]/edit` | Dynamic |
| `/admin/products/new`       | Static  |
| `/api/admin/logout`         | Dynamic |
| `/cart`                     | Static  |
| `/checkout`                 | Static  |
| `/contact`                  | Static  |
| `/order-success`            | Static  |
| `/product/[slug]`           | Dynamic |
| `/shop`                     | Static  |

---

## Commands Reference

```bash
npm run test:unit    # Run all unit tests
npm run typecheck    # TypeScript type checking
npm run build        # Production build
npm run lint         # ESLint
npm run dev          # Development server
```
