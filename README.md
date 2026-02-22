# Hector Pizarro — Base Labs Challenge

## 1. Getting Started

1. Create a `.env` file based on `.env.example` and update the values accordingly.
2. Run `pnpm install`. If `esbuild` requires manual approval, check the output for a `pnpm approve-builds` prompt.
3. Optional - The last build is always included in the last commit for demo purposes. For a production environment it should be built using: `pnpm build:production`.
4. Run `pnpm start`.

## 2. Stack Overview

Since no specific backend requirements were defined, I built a Node.js server to serve static assets (HTML, JS) and expose the API endpoints consumed by the frontend.

Authentication is handled through `Supabase Auth` and a `Supabase PostgreSQL` database stores user profiles and purchase records.

The frontend is a single-page application (SPA) built with `Backbone.js` that manages all client-side routing. To identify the purchasing user, I added a login page — this also demonstrates how to handle public vs. authenticated routes and a logout flow.

The session is stored in `sessionStorage` for demo purposes, meaning the session is lost if the browser tab is closed. In a production environment, an HTTP-only cookie would be the preferred approach.

### 2.1 Backend

- **Express** — HTTP server and API routing.
- **Supabase** — Authentication service and PostgreSQL database for user profiles and corn purchases.
- **Drizzle ORM** — Type-safe database queries and schema management.
- **Zod** — Request payload validation.

### 2.2 Frontend

- **Rollup** — Bundles HTML and JS into a single minified output file.
- **Backbone.js** — Models, views, templates and client-side routing.
- **jQuery & Underscore** — Required Backbone dependencies.
- **Zod** — Form validation.

## 3. Database Architecture

In order to avoid adding out of scope complexity the app uses Supabase Auth service for authentication. Two users were created manually in the Auth db, the service takes care of creating sessions, encrypting and returning session tokens and expiring sessions as needed.

The app uses a Supabase database with two tables:

- `bl_user` - (user_id, fullname): Used as a user profile table, contains 2 users where `bl_user.user_id=auth.user_id` and `auth` is the Supabase auth table. In production this table should always be in sync with the Supabase auth table.
- `bl_corn` - (id, user_id, created_at): Stores each purchase in a row storing the buyer `user_id` and a timestamp in the `created_at` field. The table includes a composite index for `user_id + created_at` fields, this is used to improve performance enabling index only scans to obtain the count of purchases and last purchase timestamp for a user.
- Business rules require that a user can buy one corn every minute. The time frame calculation is done using the last purchase timestamp and the current database timestamp. The app uses database timestamps to avoid using timestamps obtained in the app to assure accuracy.

## 4. Backend Architecture

All code is written in JavaScript rather than TypeScript, since the production stack was not specified.

The backend app servers static files from `/` and API endpoints from `/api` routes.

Key architectural decisions:

- **ACID compliance**: Corn purchases are wrapped in database transactions to guarantee atomicity — if any step fails (e.g., rate-limit validation), the entire operation is rolled back, preventing inconsistent state.
- **Pessimistic lock**: The purchase transaction locks the user row to assure that every purchase process is atomic, avoiding potential race conditions.
- **Separation of concerns (Controller / Service / DB)** — The app defines API routes that are handled using controllers. Each controller manages HTTP(s) requests and responses. The response logic is processed in services, the related data is handled using Drizzle ORM.
- **Singleton pattern**: The database client and Supabase client are instantiated once and reused across the application.
- **Centralized error handling**: All errors are handled in `/app.js` so they can be logged to external services in production. We can define different logging strategies for a development and production environment. 429 HTTP errors are managed here as defined in business rules, the response adds a "Retry-After" header as required by best practices. Two custom Error classes were defined (AppError and RateLimitError) to allow sending additional information around the app for controller responses.
- **Authentication middleware**: Protected routes use `middleware/auth.js` to check if the request sent a valid session token in a header, verify if the session is still valid in Supabase auth and attach the user profile to the response on success.

## 5. Backend File Structure

The initial scaffolding was generated with `express-generator`. Additional directories were added as the application grew.

- `/bin`
  - `www` — Entry point script that starts the Express server.
- `/controllers` — Route handler functions for all API endpoints.
  - `cornController.js` — Handles `GET /api/corn` (returns total purchased corns and cooldown remaining) and `POST /api/corn` (records a new purchase).
  - `sessionController.js` — Handles `POST /api/session` (authenticates a user and returns a session token and user full name).
- `/db`
  - `index.js` — Exports a `db` singleton used for all database queries.
  - `schema.js` — Defines Drizzle ORM table schemas.
  - `supabase.js` — Exports a `supabase` singleton for interacting with Supabase Auth.
- `/errors`
  - `AppError.js` — Custom `Error` subclass that carries an HTTP status code.
  - `RateLimitError.js` — Custom `Error` subclass that includes a `timeLeft` property indicating seconds until the next purchase is allowed.
- `/lib`
  - `debug.js` — Singleton debug logger for development-only terminal output.
- `/middleware`
  - `auth.js` — Authentication middleware that verifies the `Authorization` header, validates the token and confirms the user profile exists. Returns a `401` on failure.
- `/routes` — The app only exposes API routes; static files are served from the default `/` route.
  - `api.js` — Defines `POST /api/session` and `GET|POST /api/corn`.
- `/services` — Business logic layer that queries the database and returns structured responses or throws errors.
  - `cornService.js` — Retrieves the current user's purchase data (total corns and cooldown) and processes new purchases inside a transaction with rate-limit validation.
  - `sessionService.js` — Authenticates the user via Supabase Auth and returns a session token with the user's full name.
- `app.js` — Configures the Express application, mounts the `/api` router and defines global 404 and error-handling middleware.

## 6. Frontend Architecture

All code is written in JavaScript, since the production codebase's TypeScript support is unknown.

The SPA is structured using a Model-View architecture. It contains:
- A route to handle navigation between login and dashboard.
- Views to control the UI logic and inject model data into the templates. Login is a public view, Dashboard is available only for authenticated sessions.
- Templates to show HTML elements and styles.
- Models to store data and retrieve it from API endpoints.
- A custom Event for internal communication between route pages and the global header.

`Tailwind CSS` is loaded via CDN for styling. In production, Tailwind classes should be purged and bundled to reduce CSS payload size. Additional styles are defined in `public/stylesheets/style.css` to animate the loader element.

As there is no official Backbone npm package available in their site, the app loads `backbone-1.6.1-min.js` using a deferred script at the end of `index.html`. JS dependencies are also loaded this way.

The SPA JS and HTML templates are bundled using `Rollup`.

A floating error toast is displayed whenever a backend error is detected.

The login page follows a mobile-first, responsive design and uses semantic HTML5 elements (`<main>`, `<header>`) along with ARIA attributes for WCAG compliance.

The demo app runs using HTTP. A production deployment should use an HTTPS domain to have all requests between frontend and backend encrypted.

### Design Patterns & Practices

- **Observer pattern** — Models have no direct dependency on views. Backbone views re-render automatically when model data changes.
- **Event delegation** — Backbone maps events declaratively in views rather than attaching listeners to individual DOM elements. This improves performance, simplifies memory management and handles re-renders gracefully.
- **Separation of concerns (Model - View)** — All DOM manipulation and UI logic lives in views. Business logic and API communication are managed through models.
- **Templates** — Responsiveness, accessibility and styling are defined in HTML templates. Views contain only the logic that controls UI behavior.
- **Memory management** — A shared helper handles cleanup when views are swapped. All API requests include an `AbortController` signal so in-flight requests are cancelled on view transitions, preventing memory leaks.
- **Pessimistic locking** — Buttons that trigger API requests display a loading indicator and are disabled until the server responds, preventing duplicate submissions.

## 7. Frontend File Structure

The folder structure is designed to scale as the application grows.

- `/events`
  - `headerEvent.js` — Custom event bus for communication between page views and the header. Used to trigger the error toast, toggle the logout button visibility or initiate a logout.
- `/models`
  - `DashboardModel.js` — Handles `POST` requests for corn purchases.
  - `LoginPageModel.js` — Manages login form state and field validation.
  - `SessionModel.js` — Sends login credentials via `POST` to create a session.
- `/templates`
  - `dashboard.html` — Template for the corn purchase dashboard.
  - `login.html` — Template for the login form.
- `/views`
  - `BaseView.js` — Abstract base view extended by all page views; contains shared logic to keep things DRY.
  - `DashboardPageView.js` — Authenticated view displaying the user's name, total purchased corns and a purchase button.
  - `HeaderView.js` — Persistent global view rendered outside the router. Contains the app title, a logout button (visible on authenticated pages) and the floating error toast.
  - `LoginPageView.js` — Public view rendering the login form. Displays demo credentials at the top for convenience.
- `AppRouter.js` — Manages SPA routing. Includes a `swapView()` function that frees memory when views are replaced and an `execute()` guard that checks for an active session before granting access to authenticated routes.
- `index.js` — Application entry point. Initializes the router, renders the main page layout and mounts the header view (which lives outside the router since it is always visible).
- `setSessionHeader.js` — Utility that sets the session token on the global AJAX header, ensuring all subsequent API requests include the `Authorization` header automatically.

## 8. Deployment Strategy

For this demo, a simple deployment flow is used: a **Vercel** project monitors the `main` branch and every push triggers an automatic production deployment.

For a production environment, I would recommend a **Gitflow** branching model:

1. All CI/CD pipelines are defined in **GitHub Actions** YAML files.
2. A `main` branch is connected to Vercel for automated production deployments.
3. A `develop` branch serves as the integration branch — developers create feature branches from it.
4. When work is complete, the developer opens a **Pull Request** to merge into `develop`. The CI pipeline runs all unit tests. The PR cannot be merged until tests pass.
5. Pull requests are peer-reviewed and approved. Once merged, QA verifies that acceptance criteria have been met.
6. The QA team tests the `develop` branch to ensure overall application stability.
7. Periodically, `develop` is merged into `main`. This triggers the full test suite (unit + end-to-end). The GitHub Action creates a new release, tags the version and merges to `main`, which in turn triggers Vercel to deploy to production.
