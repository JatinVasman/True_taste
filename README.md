# Delhi Wally — Pure Spices, True Flavors

Official web application for **Delhi Wally**, purveyors of 100% natural, unadulterated Indian spices (Red Chilli, Turmeric, Dhaniya, Jeera, and artisanal Garam Masala).

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) (App Router, Turbopack)
- **UI & Styling**: [Tailwind CSS](https://tailwindcss.com), [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Email & Communications**: [Resend](https://resend.com)
- **Deployment**: Netlify

## Getting Started

First, install dependencies:

```bash
npm install
```

Configure environment variables:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

## Production Build

To create an optimized production build:

```bash
npm run build
```

To run the production server:

```bash
npm run start
```

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `RESEND_API_KEY` | server only | Sends order and contact emails via [Resend](https://resend.com) |
| `RESEND_FROM_EMAIL` | server only | Sender, e.g. `Delhi Wally <noreply@truetaste.in>` (domain must be verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL used for SEO metadata, sitemap, structured data, emails and WhatsApp links. Defaults to `https://truetaste.in` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | public | Optional. WhatsApp order number, defaults to `918810303231` |

## Product images

Product, combo and page photos in `public/images/scenes/` are composed from the
**real pack photos** (`public/images/*.png`) placed on AI-generated backgrounds,
so the labels, QR codes and net weights are never redrawn.

- Background prompts: `docs/image-prompts.md`
- Background sources: `assets/scene-backgrounds/` (not served)
- Re-render after changing a background or a layout (needs Python 3 + Pillow):

```bash
python3 scripts/compose_scenes.py              # all scenes
python3 scripts/compose_scenes.py jeera        # one scene
```

Jar positions for each scene are set in `SCENES` in `scripts/compose_scenes.py`.

## Before deploying

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## License

Private repository. All rights reserved © Delhi Wally.
