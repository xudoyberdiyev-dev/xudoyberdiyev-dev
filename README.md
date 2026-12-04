<h1 align="center">Hi, I'm Azizbek 👋</h1>
<p align="center"><b>Full-Stack Developer · Java / Spring Boot · React / Next.js · TypeScript</b><br/>
I build production-ready business software — ERP systems, Telegram bots and mobile apps.</p>

<p align="center">
  <a href="mailto:azizbekxudoyberdiyev4423@gmail.com"><img src="https://img.shields.io/badge/Email-azizbekxudoyberdiyev4423%40gmail.com-D14836?style=flat&logo=gmail&logoColor=white" alt="Email"/></a>
  <img src="https://img.shields.io/badge/Location-Tashkent%2C%20Uzbekistan-0A66C2?style=flat&logo=googlemaps&logoColor=white" alt="Tashkent"/>
  <img src="https://img.shields.io/badge/Open%20to-Full--time%20%7C%20Freelance-2EA44F?style=flat" alt="Open to work"/>
</p>

---

### 🌐 Portfolio

**Live: [portfolio-production-bbe296b6.up.railway.app](https://portfolio-production-bbe296b6.up.railway.app)**

This repository also holds the source of my portfolio website: 6 production systems with case studies and screenshots.
Built with TanStack Start (SSR), React 19, Tailwind CSS v4 and Motion. How to run it: [docs/PORTFOLIO.md](docs/PORTFOLIO.md).

### 🧑‍💻 About me

- 🏗️ Designing and building **MEDIX** — a modular ERP for pharmaceutical wholesale distribution (Java 25, Spring Boot 4, Spring Modulith, PostgreSQL, Next.js 16).
- 🤖 Shipping Telegram products end-to-end: bot logic, admin panels, Docker deployment, backups and CI.
- 📱 Building mobile apps with **React Native / Expo** (background GPS tracking, secure storage, PIN lock).
- ✅ I care about the boring-but-important parts: database migrations, automated tests, CI/CD, security and clear documentation.

### 🛠️ Tech stack

| Area | Tools |
|---|---|
| **Backend** | ![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?logo=springboot&logoColor=white) ![Spring Security](https://img.shields.io/badge/Spring%20Security-6DB33F?logo=springsecurity&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) |
| **Frontend** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white) ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white) ![Zustand](https://img.shields.io/badge/Zustand-443E38) |
| **Mobile** | ![React Native](https://img.shields.io/badge/React%20Native-20232A?logo=react&logoColor=61DAFB) ![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white) |
| **Data** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Flyway](https://img.shields.io/badge/Flyway-CC0200?logo=flyway&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white) |
| **DevOps & Testing** | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![JUnit](https://img.shields.io/badge/JUnit%205-25A162?logo=junit5&logoColor=white) ![Testcontainers](https://img.shields.io/badge/Testcontainers-2E3440) ![Railway](https://img.shields.io/badge/Railway-0B0D0E?logo=railway&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white) |

### 🚀 Featured projects

#### 💊 [MEDIX — Pharmaceutical Distribution ERP](https://github.com/xudoyberdiyev-dev/medix) · [Live demo](https://medix-sage-delta.vercel.app)
ERP for pharma wholesalers: purchasing, warehouse stock, sales order chain, pricing, customers & suppliers, cash/debt ledger, product marking and reporting.
- **Modular monolith** with Spring Modulith — 13 domain modules (catalog, inventory, warehouse, sales, purchasing, finance, delivery, pricing, reporting, …)
- **75 Flyway migrations** on PostgreSQL 18, **70+ test classes** with Testcontainers
- OpenAPI contract shared with a typed Next.js 16 / React 19 frontend (`openapi-fetch`, TanStack Query)
- Excel & PDF report export, real-time notifications via PostgreSQL `LISTEN/NOTIFY`
- CI on GitHub Actions: build, tests, lint, typecheck, API-contract check, Docker images

`Java 25` `Spring Boot 4.1` `Spring Modulith` `PostgreSQL` `Next.js 16` `TypeScript` `Docker`

#### 💰 [SellerFlow — Profit calculator bot for marketplace sellers](https://github.com/xudoyberdiyev-dev/sellerflow)
Telegram bot that shows sellers their *real* profit per item and the right selling price for a target profit or margin. V1.0 closed beta.
- Multi-tenant data isolation, idempotent updates, optimistic locking, audit log
- Web super-admin panel with **mandatory 2FA (TOTP)** and consent-based, time-limited support access
- Docker Compose deployment with automated daily backups and restore drills; Prometheus metrics; secret scanning (gitleaks) in CI

`Java 21` `Spring Boot 3.5` `PostgreSQL` `Flyway` `React` `Docker`

#### 🚚 [Pharmacy Driver App](https://github.com/xudoyberdiyev-dev/pharmacy-driver-app)
Mobile app for delivery drivers of a pharmacy distributor: order list, delivery flow, background location tracking for dispatchers, PIN lock and secure token storage.

`React Native` `Expo Router` `TypeScript` `TanStack Query` `Zustand`

#### 🛍️ Telegram Mini Shop — [client](https://github.com/xudoyberdiyev-dev/telegram-mini-shop-client) · [admin](https://github.com/xudoyberdiyev-dev/telegram-mini-shop-admin)
E-commerce inside Telegram: Next.js Mini App storefront (catalog, cart, orders) plus a React admin panel for products, categories and orders.

`Next.js` `React` `Zustand` `Framer Motion` `Node.js` `MongoDB`

#### 📣 [Veliora Beauty Bot](https://github.com/xudoyberdiyev-dev/veliora_beauty_bot)
Serverless Telegram channel autoposter: admin approves each post and sets a price, the bot publishes on a schedule. Runs entirely on GitHub Actions — zero hosting cost.

`Python` `Telegram Bot API` `GitHub Actions`

### 📫 Let's work together

I'm open to **full-time roles** (Java / Full-Stack) and **freelance projects**.
Write to me at **[azizbekxudoyberdiyev4423@gmail.com](mailto:azizbekxudoyberdiyev4423@gmail.com)**.
