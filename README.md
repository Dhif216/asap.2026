# ASAP Autohuolto

The ASAP Autohuolto website is organized as a TypeScript and Tailwind CSS frontend with a small Java API starter. Page content, translations, and map interactions are included; images and map scripts are stored as separate assets. Service-booking and quote-request CTAs open the external booking site instead of collecting booking details on this page.

## Project layout

```text
package.json
package-lock.json
frontend/
  index.html
  public/
    images/
    vendor/
  src/
    main.ts
    legacy.css
    style.css
backend/
  src/main/java/fi/asapautohuolto/api/Application.java
.github/workflows/ci.yml
```

## Frontend

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Run those commands from the project root. Create a production build with `npm run build`; preview it with `npm run preview`.

## GitHub Pages

The frontend is configured for the `asap.2026` project site and is deployed automatically from the `main` branch by GitHub Actions:

`https://dhif216.github.io/asap.2026/`

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The first deployment runs after pushing to `main`.

The sitemap at `https://dhif216.github.io/asap.2026/sitemap.xml` lists Finnish, English, and Swedish language URLs with `hreflang` alternates. Submit it in Google Search Console after the site is deployed.

## Java API

Requires JDK 17 or newer. The starter API listens on port 8080 by default; set `PORT` to change it.

```powershell
New-Item -ItemType Directory -Force backend\target\classes
javac --add-modules jdk.httpserver -d backend\target\classes backend\src\main\java\fi\asapautohuolto\api\Application.java
java --add-modules jdk.httpserver -cp backend\target\classes fi.asapautohuolto.api.Application
```

The health endpoint is `GET http://localhost:8080/api/health`. Booking and quote-request links open the external booking site; neither flow submits data to this starter API.

## GitHub

The GitHub Actions workflow builds the frontend and compiles the Java API on pushes and pull requests.
