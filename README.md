# ShipCheck CLI

[![ShipCheck Score](https://shipcheck.feedmycode.com/badge/1533868d50bf.svg)](https://shipcheck.feedmycode.com/r/1533868d50bf)

5-second pre-launch diagnostic CLI for **HTTP Security Headers**, **AI Search (`llms.txt` / GEO)**, **OpenGraph Social Cards**, and **Technical SEO**.

🌐 **Live Web Scanner (Free, No Signup):** https://shipcheck.feedmycode.com

---

## Why ShipCheck?

Before sharing a new product on X, Product Hunt, Reddit, or Hacker News, silent launch bugs hurt trust and click-through rate:

- Broken or missing `og:image` (links render without a preview card)
- Missing `Strict-Transport-Security` (HSTS), `Content-Security-Policy` (CSP), `X-Frame-Options`, or `X-Content-Type-Options`
- Missing `/llms.txt` or `robots.txt` blocking `GPTBot`, `ClaudeBot`, or `PerplexityBot`
- Missing Schema.org JSON-LD or empty client-side SPA HTML
- Slow origin TTFB or missing canonical / sitemap tags

## Quick Start (Zero Dependencies, Node 18+)

```bash
git clone https://github.com/buiphucminhtam/shipcheck-cli.git
cd shipcheck-cli
node shipcheck.mjs https://your-startup.com
```

Or curl the public API directly:

```bash
curl -s -X POST https://shipcheck.feedmycode.com/api/scan \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

## What You Get

- **Free Unlimited Scans:** 0–100 Launch Score, 4 pillar grades, live `og:image` reachability test, social preview card, and embeddable SVG badge.
- **Optional Tailored Copy-Paste Fix Kit ($9 one-time):** Auto-generated `public/llms.txt`, `public/robots.txt`, Cloudflare/Vercel/Netlify/Nginx security headers, fixed `<head>` OG + JSON-LD block, and downloadable Markdown audit report.

## Built With & Related Open-Source Tools

ShipCheck runs on $0/mo Cloudflare Workers + Hono + D1 with PayPal Business Orders API v2.

- [edgepay-cloudflare-paypal](https://github.com/buiphucminhtam/edgepay-cloudflare-paypal): Free open-source PayPal-safe CSP helper and server-side v2 capture validation checklist for Cloudflare Workers, plus the $19 [EdgePay Starter Kit](https://edgepay.feedmycode.com) boilerplate extracted from this production stack.

## License

MIT
