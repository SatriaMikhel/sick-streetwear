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
