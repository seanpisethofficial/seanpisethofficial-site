# Sean Piseth Official Website

Premium personal creator website for **Sean Piseth Official** — Cambodian Digital Creator, Gaming & Lifestyle Creator, and Social Media Personality.

Domain: `seanpisethofficial.com`  
Copyright: `© SeanPisethOfficial 2026`

## Features

- Next.js App Router
- Tailwind CSS responsive dark UI
- Framer Motion animations
- Premium glassmorphism cards
- Cinematic black/white profile hero
- Social media icon grid
- SEO metadata, Open Graph, favicon support
- Privacy Policy and Terms pages
- Ready for Vercel deployment

## Folder Structure

```txt
seanpisethofficial-site/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── privacy/page.tsx
│   └── terms/page.tsx
├── components/
│   ├── About.tsx
│   ├── Community.tsx
│   ├── Contact.tsx
│   ├── ContentCards.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Portfolio.tsx
│   ├── SectionHeader.tsx
│   └── SocialLinks.tsx
├── lib/
│   └── data.ts
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── profile.svg
├── .env.example
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Setup

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Replace Profile Image

The project includes a placeholder cinematic profile image at:

```txt
public/profile.svg
```

To use your real uploaded black-and-white portrait:

1. Add your image to `public/profile.jpg`.
2. Open `components/Hero.tsx` and replace:

```tsx
src="/profile.svg"
```

with:

```tsx
src="/profile.jpg"
```

3. Open `app/layout.tsx` and replace the Open Graph image path from `/profile.svg` to `/profile.jpg`.

## Environment Variables

Copy `.env.example` to `.env.local` if needed:

```bash
cp .env.example .env.local
```

Default value:

```env
NEXT_PUBLIC_SITE_URL=https://seanpisethofficial.com
```

## Deploy to Vercel

1. Upload this project to GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Set framework as Next.js.
5. Add environment variable if needed:

```env
NEXT_PUBLIC_SITE_URL=https://seanpisethofficial.com
```

6. Deploy.

## Social Links Included

- Facebook
- YouTube
- TikTok
- Discord
- CapCut
- Instagram
- Telegram
- GitHub
- X / Twitter
- Twitch
- LinkedIn
- ALS Social
- Spotify

## Notes

This website uses clean, professional wording and avoids fake followers, fake verification, fake achievements, fake awards, or fake partnerships.
