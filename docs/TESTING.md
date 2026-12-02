# Verification checklist

Automated: `node --test tests/cart.test.cjs`.

Manual browser checks (not yet recorded):
- 320/390/768/1440px: header, catalog, images, modal, cart and footer.
- Filter each category; choose multiple sizes and inspect totals, plus/minus and removal.
- Refresh page and verify persisted cart; test corrupted storage and blocked storage.
- Product modal to cart: page remains locked; close returns focus to original opener.
- Tab/Shift+Tab, Escape, overlay backdrop, article modal.
- Checkout never creates an order; newsletter never submits an email.
- Reduced motion: ticker and reveal respect preference.
- Verify local asset paths, links, and measure Lighthouse on deployed version.

## Recorded verification — 2026-12-02

Source snapshot: `81c2838d69b75bfe2efa4d3b28529548c7b8a1a9`.

- 5/5 existing unit-test scenarios passed when the fetched helper module and test source were executed in a JavaScript harness with an assertion adapter. This was not a run of the Node test runner.
- Browser entry script parsed successfully.
- Static scan found no unresolved local asset filenames, duplicate HTML IDs or unresolved internal anchor targets.
- Browser, deployment, visual, accessibility and Lighthouse checks remain pending: the testing environment could not reach the live site or clone the repository.
