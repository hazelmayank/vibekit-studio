# VibeKit Studio Frontend Architecture

This document explains the complete frontend that was built for **VibeKit Studio**:
**React + Vite + React Router + Tailwind CSS**, with a premium SaaS-like UI, a shared themed
preview renderer for both the **Builder** and the **Public page**, and production-style code organization.

---

## Tech Summary

- **React (functional components + hooks)**
- **Vite** (build + dev server)
- **React Router** (route structure for landing/auth/dashboard/builder/public)
- **Tailwind CSS v4** (all styling through utility classes + small custom CSS utilities)
- **Cookie-based auth integration** (all fetch calls use `credentials: "include"`)

---

## Folder Structure

```text
src/
├── api/
│   ├── client.js            # fetch wrapper using credentials: "include"
│   ├── auth.js              # auth-signup/login/logout API helpers
│   ├── pages.js             # private page APIs (list/create/get/update/publish/unpublish/duplicate)
│   └── public.js            # public page APIs (by-slug, view increment, contact submission)
│
├── context/
│   ├── auth-context.js     # AuthContext (fast-refresh safe)
│   └── AuthProvider.jsx    # AuthProvider that hydrates auth state via /api/pages-list
│
├── hooks/
│   ├── useAuth.js          # hook wrapper around AuthContext
│   └── useUiTheme.js       # hook for light/dark mode toggle
│
├── components/
│   ├── ui/                 # reusable primitives (Button/Input/Card/etc.)
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Textarea.jsx
│   │   ├── Select.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Spinner.jsx
│   │   └── ThemeToggle.jsx
│   │
│   ├── layout/
│   │   └── ProtectedRoute.jsx
│   │
│   ├── preview/            # shared renderer for builder + public
│   │   ├── PagePreview.jsx
│   │   ├── PreviewShell.jsx
│   │   ├── Preview section components:
│   │   │   ├── HeroSectionPreview.jsx
│   │   │   ├── FeaturesSectionPreview.jsx
│   │   │   ├── GallerySectionPreview.jsx
│   │   │   └── ContactSectionPreview.jsx
│   │
│   └── builder/
│       ├── PageEditorPanels.jsx   # left editing panel + section reorder UI
│       ├── PreviewFrame.jsx        # right panel frame with true width switching (desktop/tablet/mobile)
│       └── ThemePicker.jsx
│
├── data/
│   └── themes.js           # theme tokens (6 themes) + shared CSS variable mapping
│
├── pages/
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── DashboardPage.jsx
│   ├── BuilderPage.jsx
│   └── PublicPage.jsx
│
├── utils/
│   ├── pageState.js       # clone/equality helpers + update payload shaping
│   └── slug.js            # slugify + format validation
│
├── App.jsx                 # route definitions
└── main.jsx               # React entry + providers + BrowserRouter
```

---

## Routing (React Router)

### Public routes

- `/`  
  Landing page (premium marketing UI + 3 example theme cards + CTA)

- `/login`  
  Login page (email/password + validation + cookie-based auth via backend)

- `/signup`  
  Signup page (email/password + validation + cookie-based auth via backend)

- `/p/:slug`  
  Public published mini-site:
  - Fetches by slug using `GET /api/public-page-by-slug?slug=...`
  - Increments views using `POST /api/public-page-view`
  - Submits contact form using `POST /api/public-page-contact`

### Authenticated routes

- `/app`  
  Dashboard (list pages + create + duplicate + open builder)

- `/app/pages/:id`  
  Page builder:
  - Fetches page using `GET /api/pages-get?id=...`
  - Live preview uses the shared `PagePreview` renderer
  - Save uses `PUT /api/pages-update`
  - Publish/unpublish uses `POST /api/pages-publish` and `POST /api/pages-unpublish`
  - Duplicate uses `POST /api/pages-duplicate`

### Protected access

`ProtectedRoute` uses the auth context:
- While hydrating session: shows a loading state
- If unauthorized: redirects to `/login`

---

## Backend API Integration

All calls are routed through the app `src/api/client.js` wrapper:

- Adds `credentials: "include"` so auth cookies are sent
- Parses JSON responses
- Throws an Error with `status` + `message` for error UI

### Auth endpoints

- `POST /api/auth-signup`  (email/password)
- `POST /api/auth-login`   (email/password)
- `POST /api/auth-logout`

### Private page endpoints (logged-in user)

- `GET /api/pages-list`
- `POST /api/pages-create`   (title + themeKey)
- `GET /api/pages-get?id=...`
- `PUT /api/pages-update`     (title/themeKey/sectionOrder/hero/features/gallery/contact/slug)
- `POST /api/pages-publish`
- `POST /api/pages-unpublish`
- `POST /api/pages-duplicate`

### Public page endpoints (no auth)

- `GET /api/public-page-by-slug?slug=...`
- `POST /api/public-page-view`
- `POST /api/public-page-contact`

---

## Data Model Mapping (Frontend <-> Backend Page Shape)

The frontend edits and renders the same fields your backend stores:

- `themeKey` maps to the theme tokens in `src/data/themes.js`
- `sectionOrder` controls the order of:
  - `hero`
  - `features` (array of cards)
  - `gallery`  (array of imageUrl + alt)
  - `contact` (heading + subtext)

Builder edits are managed as a local draft state and saved via `PUT /api/pages-update`.
The public page uses the same `PagePreview` layout rules to keep builder preview identical.

---

## Theme System (Shared Tokens)

File: `src/data/themes.js`

- Defines **6 themes**:
  - `minimal`
  - `neo-brutal`
  - `dark-neon`
  - `pastel-soft`
  - `luxury-serif`
  - `retro-pixel`
- Exports:
  - `THEME_KEYS` and `THEME_META` (for UI labels)
  - `getThemeCssVars(themeKey)` (converts theme into CSS variables)

These CSS variables are applied by `src/components/preview/PreviewShell.jsx`
so the builder and public pages stay visually identical.

---

## Shared Preview Renderer (Builder + Public)

Key components:

- `src/components/preview/PagePreview.jsx`
  - Takes `page` + `themeKey` + `onContactSubmit` + `contactDisabled`
  - Computes normalized `sectionOrder`
  - Renders fixed sections using:
    - `HeroSectionPreview`
    - `FeaturesSectionPreview`
    - `GallerySectionPreview`
    - `ContactSectionPreview`

- `src/components/preview/PreviewShell.jsx`
  - Applies shared theme CSS variables to the preview root

This is how the builder preview looks exactly like the published page.

---

## Responsive Preview (True Width Switching)

File: `src/components/builder/PreviewFrame.jsx`

The preview uses a real width container:
- desktop: 1200px
- tablet: 768px
- mobile: 375px

To avoid breakpoint mismatch, the preview uses container-based breakpoints:
- preview root uses `@container`
- preview sections use container rules (so layout changes follow preview width)

---

## Builder UX States

- Loading editor state when page fetch is in progress
- Error state when page cannot be loaded
- Save flow:
  - Shows `Saving...` and then `Saved`
  - Shows slug validation and backend conflict errors (409)
- Publish/unpublish flow:
  - Uses busy flags to disable actions while publishing

---

## Landing Page UI Notes (Premium Styling + Animations)

- Theme cards are implemented with `ThemeShowcaseCard`
- Light/dark contrast is handled by:
  - consistent text color utilities (`text-stone-*` / `dark:text-stone-*`)
  - theme-inner background usage (`background: var(--vk-bg)`)
- Adds tasteful animations and staggered entrance effects
- Adds subtle separators in light mode to improve “section rhythm”

---

## How to Run

1. Ensure your backend / Netlify functions are running and reachable.
2. In this repo:
   - `npm run dev`
3. Build:
   - `npm run build`

Tailwind and React compile through Vite. API calls rely on the `/api/*` paths and auth cookies.

---

## Extending Later

This architecture is designed for easy enhancement:

- Add new section types:
  - Extend `PagePreview` renderer
  - Extend `PageEditorPanels` (editor + draft model)
- Add more themes:
  - Update `src/data/themes.js`
  - Theme selector automatically adapts
- Add analytics:
  - Extend `PublicPage.jsx` view/contact handlers

