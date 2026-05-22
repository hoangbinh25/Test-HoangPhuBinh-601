# Vertical Scroll Video Feed — Next.js + TypeScript

This project is a demo implementing a vertical scroll video feed (like short-form apps) using Next.js App Router and TypeScript.

Features:

- Fullscreen vertical scroll with CSS Scroll Snap
- Video player component: click to Play/Pause
- Auto-play on scroll using Intersection Observer (plays when 50% visible)
- Like button toggles color and updates count
- Responsive nav: left sidebar on desktop, bottom nav on mobile

Run locally:

```bash
npm install
npm run dev
```

Play/Pause logic (brief):

- Each `VideoCard` uses an `IntersectionObserver` observing the card element with threshold 0.5. When intersection ratio >= 0.5, the code attempts to `play()` the `<video>` element and sets `playing` state. When below threshold the element is `pause()`d.
- Additionally, clicking the card toggles play/pause manually. The IntersectionObserver provides automatic play/pause during scroll and click acts as a user override.

Deployment: push to GitHub and deploy to Vercel (App Router is supported). Name the Vercel project as requested.
