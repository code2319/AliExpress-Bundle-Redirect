# AliExpress Bundle Redirect

A minimal Chrome Manifest V3 extension that redirects AliExpress `BundleDeals2`
pages to the first product ID found in the `productIds` query parameter.

Example:

`https://www.aliexpress.com/ssr/300000512/BundleDeals2?...&productIds=1005007791498590`

becomes:

`https://www.aliexpress.com/item/1005007791498590.html`

## Install in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder, which contains `manifest.json`.
5. Open a `BundleDeals2` URL with a `productIds` parameter.

After editing the files, click **Reload** on the extension card to pick up changes.

The extension runs at document start on AliExpress pages. If a bundle URL contains
multiple product IDs, it redirects to the first numeric ID, including when IDs
are comma-separated or supplied in repeated `productIds` parameters. An entry
such as `1005007987894212:12000043169428437` redirects using the part before
the colon. Pages without a valid ID are left alone.

## Notes

- No data is collected or sent anywhere.
- The extension only matches `www.aliexpress.com` and `aliexpress.com`.
- To disable it, toggle it off or remove it from `chrome://extensions`.
