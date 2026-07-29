# BlogSphere — React Frontend

A production-ready, fully responsive React 19 + Vite frontend for a Medium/Dev.to-style blogging platform, built to integrate with the companion Spring Boot + JWT REST API.

## Tech stack

- **React 19** + **Vite** — functional components & hooks only
- **React Router DOM v6** — routing, nested layouts, route guards
- **Axios** — API client with request/response interceptors
- **TanStack Query (React Query)** — server-state caching, mutations, optimistic updates
- **React Hook Form** — form state & validation
- **Tailwind CSS** (+ `@tailwindcss/typography`) — utility-first styling, dark mode via `class` strategy
- **React Toastify** — toast notifications
- **Lucide React** — icons
- **Framer Motion** — micro-animations
- **Recharts** — admin dashboard charts
- **date-fns**, **jwt-decode**, **clsx** — small focused utilities

This was scaffolded and **actually built with `npm run build` and linted with `npm run lint`** (both pass clean) — not just hand-written and assumed to work.

## Getting started

```bash
npm install
cp .env.example .env   # then edit VITE_API_BASE_URL to point at your backend
npm run dev             # http://localhost:5173
```

Build for production:
```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Environment variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the Spring Boot REST API | `http://localhost:8080/api/v1` |
| `VITE_APP_NAME` | Display name used in the navbar/footer/title | `BlogSphere` |

## Project structure

```
src/
├── assets/
├── components/
│   ├── common/     # Spinner, SkeletonLoader, EmptyState, ErrorState, Pagination, SearchBar, Avatar, Badge, ConfirmDialog, ErrorBoundary
│   ├── layout/      # Navbar, Footer, AdminSidebar
│   ├── ui/          # Button, Input, TextArea, Select, Modal
│   ├── blog/        # BlogCard, FeaturedCard, CategoryCard, AuthorCard, LikeButton, ShareButtons, RelatedPosts
│   ├── comment/     # CommentForm, CommentItem, CommentList
│   └── admin/       # StatCard
├── pages/
│   ├── auth/        # Login, Register
│   ├── blog/        # Home, Explore, SearchResults, BlogDetails, AuthorProfile, Editor
│   ├── categories/  # CategoryList, CategoryDetails
│   ├── profile/     # Profile, EditProfile, ChangePassword, MyPosts, LikedPosts
│   ├── admin/        # Dashboard, UsersManagement, PostsManagement, CategoriesManagement, CommentsModeration
│   └── errors/       # NotFound, Forbidden
├── layouts/          # MainLayout, AuthLayout, AdminLayout
├── routes/           # ProtectedRoute, AdminRoute, PublicOnlyRoute
├── hooks/            # useAuth, useTheme, useDebounce, useConfirm
├── context/          # AuthContext, ThemeContext (+ split *-context.js files for fast-refresh)
├── services/         # api.js (axios + interceptors) + one module per resource
├── utils/             # formatDate, readingTime, initials, errorMessage
├── constants/         # routes.js, index.js
├── App.jsx            # route table (lazy-loaded pages)
└── main.jsx            # providers + root render
```

## Authentication & API integration

- `src/services/api.js` is the single Axios instance. It:
  - attaches `Authorization: Bearer <token>` to every request automatically,
  - on a `401` (and not already retried, and not an `/auth/**` call), calls `POST /auth/refresh` with the stored refresh token, retries the original request once, and **queues** any other requests that 401'd while a refresh is already in flight (no duplicate refresh calls),
  - clears tokens and redirects to `/login?sessionExpired=1` if the refresh itself fails.
- Tokens are stored in `localStorage` (`bs_access_token` / `bs_refresh_token`). This matches a short-lived-access-token + refresh-token design; see "Security notes" below if you want to harden this further.
- `AuthContext` decodes the JWT on load (`jwt-decode`) to check expiry, then hydrates the user profile via `GET /users/me`.
- Route guards: `ProtectedRoute` (must be logged in), `AdminRoute` (must have `ROLE_ADMIN`), `PublicOnlyRoute` (Login/Register redirect away if already authenticated).

## Performance techniques used

- **Route-based code splitting** — every page is `React.lazy`-loaded; `App.jsx` wraps the router in a single `<Suspense>`.
- **Manual vendor chunking** (`vite.config.js`) — React, TanStack Query/Axios, Recharts and Framer Motion each get their own cacheable chunk.
- **Debounced search** — `useDebounce` (400ms) on the Explore/Search/Admin search inputs to avoid firing a request per keystroke.
- **React Query caching** — `staleTime: 30s`, disabled `refetchOnWindowFocus`, automatic de-duplication of in-flight requests.
- **Image lazy loading** — `loading="lazy"` on blog cover images.
- **Optimistic UI** — the Like button updates instantly and rolls back on error.

## Known gaps vs. the original spec (backend limitations)

This frontend integrates with the specific Spring Boot backend built alongside it. That backend **does not** currently expose every capability the original design brief asked for. Rather than fabricate data against endpoints that don't exist, these are handled explicitly:

| Requested feature | Status | Why / workaround |
|---|---|---|
| Forgot / Reset Password | Not implemented | Backend has no password-reset endpoint or email service. Add `POST /auth/forgot-password` + `POST /auth/reset-password` server-side to enable this. |
| Bookmarks | Not implemented | No bookmark endpoint on the backend (separate from Likes). |
| Tags | Not implemented | The `Post` entity only has a single `Category`, not a tags collection. Category filtering is fully implemented instead. |
| "Liked posts" page | Implemented via workaround | No `GET /users/me/likes` endpoint exists — only a like-toggle action. The page pages through the public feed and filters by the per-post `likedByCurrentUser` flag. Not exhaustive for large catalogs; add a dedicated endpoint for a proper version. |
| Author's post list on their public profile | Implemented via workaround | No `GET /posts?author=username` filter exists (only `/posts/me` for the *authenticated* user). The Author Profile page filters the public feed client-side by `author.username`. |
| Admin "all comments" moderation queue | Implemented via workaround | No `GET /admin/comments` listing endpoint exists — only per-post comment listing + delete-by-id. The admin Comments page has the admin pick a post first, then moderates that post's comments. |
| User Growth / Posts-per-Month charts | Not implemented | The dashboard endpoint returns aggregate totals only, no time-series data. Shown instead: Posts-by-Category (bar) and Published-vs-Draft (pie), both backed by real endpoints. |
| Cover image file upload | Not implemented as a file upload | `PostRequest.coverImageUrl` is a plain string field on the backend — there's no multipart upload endpoint. The editor takes a cover image URL instead (paste a link from any image host/CDN). |
| Infinite scroll | Not implemented (pagination used instead) | Marked optional in the brief; classic pagination pairs cleanly with the backend's `Page<T>` response shape and is more accessible. |

If you extend the backend to close any of these gaps, the corresponding frontend page has an inline code comment pointing at exactly what to swap in.

## Accessibility

Semantic landmarks (`header`, `main`, `nav`, `footer`), `aria-label`s on icon-only buttons, `aria-pressed` on the Like toggle, `aria-current="page"` on active pagination, focus-visible rings on all interactive elements, and a Modal that traps `Escape`-to-close and locks body scroll while open.

## Security notes

- JWT stored in `localStorage` for simplicity — acceptable for many apps, but if you need XSS-hardened storage, move the access token to an in-memory store and the refresh token to an `HttpOnly` cookie (requires a small backend change to set/read that cookie).
- All mutating admin actions (delete user/post/comment, change roles) require the user to hold `ROLE_ADMIN` both client-side (`AdminRoute`) *and* server-side — the Spring Security config is the real enforcement boundary; the frontend guard is just UX.
- CORS: make sure the backend's `SecurityConfig` CORS configuration allows your deployed frontend origin.

## Linting & formatting

```bash
npm run lint     # ESLint (flat config, eslint.config.js)
npm run format   # Prettier, writes in place
```
"# Blog-Platform-Frontend" 
