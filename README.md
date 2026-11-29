# Portfolio API

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-API-F38020.svg?logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-Passing-729B1B.svg?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Wrangler](https://img.shields.io/badge/Wrangler-CLI-F38020.svg?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/wrangler/)

Cloudflare Workers serverless JSON API serving dynamic content to the Astro portfolio frontend.

- **Frontend Repository**: [astro-portfolio](https://github.com/ChhatreshKhatri/astro-portfolio)
- **Frontend Service**: `src/services/api.ts`
- **Environment Variable**: `PUBLIC_API_URL`

---

## ⚡ Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET`, `HEAD` | API root health check and status payload |
| `/home` | `GET`, `HEAD` | Intro, typewriter roles, statistics, selected work, enterprise credibility, and capabilities |
| `/about` | `GET`, `HEAD` | Biography, work experience, decoupled honors & recognition, education credentials, and tech stack |
| `/projects` | `GET`, `HEAD` | Comprehensive projects catalog, architectural highlights, badges, and demo/repo links |

All endpoints support `HEAD` requests (RFC-compliant empty body with edge caching headers) and `OPTIONS` preflight requests for CORS.

---

## 🛠️ Tech Stack

- **Runtime**: [Cloudflare Workers](https://workers.cloudflare.com/) (Edge Serverless)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Dev CLI**: [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- **Testing**: [Vitest](https://vitest.dev/) (Cloudflare Workers pool)

---

## 📁 Project Structure

```text
src/
  index.ts         # Worker fetch handler, routing, CORS & cache headers
  data.json        # Default root payload
  home.json        # Homepage dynamic data
  about.json       # About page data (Experience, Awards, Education, Skills)
  projects.json    # Showcase projects catalog
test/
  index.spec.ts    # Comprehensive Vitest unit & integration test suite
wrangler.jsonc     # Cloudflare Worker configuration & bindings
```

---

## 🚀 Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Run the Worker locally

```bash
npm run dev
```

Or using Wrangler directly:

```bash
npx wrangler dev
```

### 3. Run test suite

```bash
npm test
```

Executes 7 unit and integration tests verifying all routes, 404 handling, 405 method guards, CORS preflight headers, and RFC-compliant HEAD responses.

---

## 🌐 CORS Configuration

The Worker inspects the incoming `Origin` against `ALLOWED_ORIGINS` (comma-separated):

```env
ALLOWED_ORIGINS=https://www.chhatreshkhatri.com,http://localhost:4321
```

For local testing with Wrangler, configure this in your `.dev.vars` file.

---

## 🚢 Deployment

Deploy to Cloudflare edge network:

```bash
npm run deploy
```

Regenerate Cloudflare Worker type bindings:

```bash
npm run cf-typegen
```

---

## 🔗 Frontend Integration

In the [astro-portfolio](https://github.com/ChhatreshKhatri/astro-portfolio) frontend:

1. Configure `PUBLIC_API_URL` in `.env`:
   ```env
   PUBLIC_API_URL=http://127.0.0.1:8787
   ```
2. The frontend fetches data server-side via `src/services/api.ts` with zero client-side layout shifts and automatic edge caching.

---

## 📚 Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Cloudflare Workers Limits & Quotas](https://developers.cloudflare.com/workers/platform/limits/)
- [Wrangler Configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)


---

## 🧷 Share My Portfolio

<div align="center">

Share my portfolio ([https://www.chhatreshkhatri.com/](https://www.chhatreshkhatri.com/)) with your friends in just a click:

<a title="Mail" href="mailto:?subject=Chhatresh%20Khatri%20%7C%20Portfolio&body=Check%20out%20Chhatresh%20Khatri%27s%20Portfolio%3A%20https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/gmail.svg" width="32px" alt="Email share"/></a>
<a title="Facebook" href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/facebook.svg" width="32px" alt="Facebook share"/></a>
<a title="X (Twitter)" href="https://x.com/intent/tweet?url=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&text=Check%20out%20Chhatresh%20Khatri%27s%20Portfolio"><img src="https://cdn.chhatreshkhatri.com/icons/x.svg" width="32px" alt="X share"/></a>
<a title="WhatsApp" href="https://api.whatsapp.com/send?text=Check%20out%20Chhatresh%20Khatri%27s%20Portfolio%3A%20https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/whatsapp.svg" width="32px" alt="WhatsApp share"/></a>
<a title="LinkedIn" href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/Linkedin.svg" width="32px" alt="LinkedIn share"/></a>
<a title="Bluesky" href="https://bsky.app/intent/compose?text=Check%20out%20Chhatresh%20Khatri%27s%20Portfolio%20https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/bluesky.svg" width="32px" alt="Bluesky share"/></a>
<a title="Threads" href="https://www.threads.net/intent/post?text=Check%20out%20Chhatresh%20Khatri%27s%20Portfolio%20https%3A%2F%2Fwww.chhatreshkhatri.com%2F"><img src="https://cdn.chhatreshkhatri.com/icons/threads.svg" width="32px" alt="Threads share"/></a>
<a title="Telegram" href="https://t.me/share/url?url=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&text=Chhatresh%20Khatri%20%7C%20Portfolio"><img src="https://cdn.chhatreshkhatri.com/icons/telegram.svg" width="32px" alt="Telegram share"/></a>
<a title="Reddit" href="https://www.reddit.com/submit?url=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&title=Chhatresh%20Khatri%20%7C%20Portfolio"><img src="https://cdn.chhatreshkhatri.com/icons/reddit.svg" width="32px" alt="Reddit share"/></a>
<a title="Hacker News" href="https://news.ycombinator.com/submitlink?u=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&t=Chhatresh%20Khatri%20%7C%20Portfolio"><img src="https://cdn.chhatreshkhatri.com/icons/hackernews.svg" width="32px" alt="Hacker News share"/></a>
<a title="Pinterest" href="https://pinterest.com/pin/create/button/?url=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&media=https%3A%2F%2Fcdn.chhatreshkhatri.com%2Ficons%2Fopengraph-image.png&description=Chhatresh%20Khatri%20%7C%20Full-Stack%20Software%20Engineer%20%26%20AI%20Product%20Builder"><img src="https://cdn.chhatreshkhatri.com/icons/pinterest.svg" width="32px" alt="Pinterest share"/></a>
<a title="Tumblr" href="https://www.tumblr.com/widgets/share/tool?canonicalUrl=https%3A%2F%2Fwww.chhatreshkhatri.com%2F&title=Chhatresh%20Khatri%20%7C%20Portfolio"><img src="https://cdn.chhatreshkhatri.com/icons/tumblr.svg" width="32px" alt="Tumblr share"/></a>

</div>
