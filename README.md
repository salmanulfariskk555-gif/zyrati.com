# ZYRATI Herbs — Brand Storefront

A responsive herbal hair-care storefront for ZYRATI Herbs, styled with the brand's deep botanical green and warm gold palette.

## Current storefront features
- Responsive desktop and mobile navigation
- Hero, product collection, brand story, ingredient section and herbal journal
- ZYRATI Herbs Herbal Hair Oil product information based on the supplied 50 ml sample label
- Product quick view, ingredient and usage details, FAQ
- Search overlay and category filtering
- Browser-persisted shopping bag (localStorage)

## Product data accuracy
The supplied label identifies a **50 ml sample marked “NOT FOR SALE”**. It lists rosemary, peppermint, coconut oil, amla, hibiscus and bhringraj. The page therefore does not invent a retail price or claim the sample is purchasable. Confirm retail SKU, final product images, pack size and selling price before accepting orders.

## Before taking live orders
This repository currently contains a front-end storefront only. A production commerce launch still needs:
- Confirmed retail product catalogue, prices, stock and product photographs
- Verified business contact details and shipping/returns policy
- Secure server-side order handling and database
- Payment gateway account and server-side integration (never put secret keys in browser code)
- Order notifications and admin order management
- Email/newsletter service integration

## Publish with GitHub Pages
In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Wait for the Pages deployment to complete before sharing the live URL.

## Files
- `index.html` — storefront
- `style.css` — responsive brand styling
- `script.js` — navigation, quick view, search and local shopping bag
