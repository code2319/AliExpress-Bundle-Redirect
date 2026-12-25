(() => {
  // Only handle AliExpress Bundle Deals landing pages.
  const path = window.location.pathname;
  if (!/\/BundleDeals2\/?$/i.test(path)) return;

  const params = new URLSearchParams(window.location.search);
  // Entries can include a colon followed by a secondary ID.
  const firstId = params.getAll("productIds")
    .flatMap((value) => value.split(","))
    .map((value) => value.trim())
    .map((value) => /^(\d+)(?::\d+)?$/.exec(value)?.[1])
    .find(Boolean);

  // AliExpress item IDs are numeric. Validate before building the destination.
  if (!firstId) return;

  const destination = `https://www.aliexpress.com/item/${firstId}.html`;

  // Avoid redirecting to the same URL if AliExpress changes its URL format.
  if (window.location.href !== destination) {
    window.location.replace(destination);
  }
})();
