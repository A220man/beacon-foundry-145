# Changelog

## 1.6.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

- All 6 validate-key tests pass (missing key 400, problematic patterns 403 with Error Code 11140, valid key 200, 404 handler)
- /validate-key endpoint handles known problematic key patterns that trigger Error Code 11140 / account locked status (sk-legacy, sk-disabled, sk-locked, sk-suspended, sk-test, sk-demo, sk-temp, sk-trial)
- Code checkpoint complete; STATUS.md and PLAN.md updated accordingly

## 1.4.0 — work-in-progress checkpoint

- All 6 validate-key tests pass (missing key 400, problematic patterns 403 with Error Code 11140, valid key 200, 404 handler)
- /validate-key endpoint handles known problematic key patterns that trigger Error Code 11140 / account locked status (sk-legacy, sk-disabled, sk-locked, sk-suspended, sk-test, sk-demo)
- Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — work-in-progress checkpoint

## 1.3.1 — test coverage update

- Added comprehensive test coverage for /validate-key endpoint
- 6 tests covering: missing key (400), problematic patterns returning Error Code 11140 (403), valid keys (200), 404 handler
- All tests pass consistently

Partial code published for continued development. Known issues: STATUS.md.

## 1.2.0 — work-in-progress checkpoint

## 1.2.0 — incremental update

- Expanded API key validation with additional problematic patterns (sk-test, sk-demo, sk-temp, sk-trial) that trigger Error Code 11140 / account locked status
- Improved coverage of known account-locking key patterns from user reports

## 1.1.0 — work-in-progress checkpoint

## 1.0.0 — work-in-progress checkpoint

## 1.0.1 — feature update

- Added /validate-key endpoint for API key validation (X-API-Key header)
- Added catch-all 404 handler for unmatched routes
