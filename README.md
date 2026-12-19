<div align="center">

# Biblioteca Popular Antonio E. Agüero

**ES:** Plataforma web oficial, catálogo digital y sistema de gestión bibliotecaria para la Biblioteca Popular Antonio Esteban Agüero (Villa Mercedes, San Luis).<br />
**EN:** Official web platform, digital catalog, and library management system for Biblioteca Popular Antonio Esteban Agüero (Villa Mercedes, San Luis).

<p>
  <a href="https://biblioaguero.com.ar">
    <img src="https://img.shields.io/badge/Live_Site-biblioaguero.com.ar-00ff88?style=for-the-badge&labelColor=0a0a0f" alt="Live Site — biblioaguero.com.ar" />
  </a>
  <img src="https://img.shields.io/badge/Next.js_15-React_19-00f0ff?style=for-the-badge&logo=nextdotjs&logoColor=00f0ff&labelColor=0a0a0f" alt="Next.js 15 & React 19" />
  <img src="https://img.shields.io/badge/Prisma_6-PostgreSQL-a855f7?style=for-the-badge&logo=prisma&logoColor=a855f7&labelColor=0a0a0f" alt="Prisma 6 & PostgreSQL" />
  <img src="https://img.shields.io/badge/Cloudinary-Media-00f0ff?style=for-the-badge&logo=cloudinary&logoColor=00f0ff&labelColor=0a0a0f" alt="Cloudinary" />
</p>

<p>
  <img src="https://img.shields.io/badge/10%2C000%2B-Books_Cataloged-00f0ff?style=flat-square&labelColor=12121a" alt="10,000+ books" />
  <img src="https://img.shields.io/badge/400%2B-Active_Members-00ff88?style=flat-square&labelColor=12121a" alt="400+ active members" />
</p>

</div>

---

## `// overview · descripción`

- **ES:** Sistema integral en producción para administrar socios, membresías, préstamos, vencimientos y un catálogo digital de más de 10.000 libros, junto con noticias, eventos, talleres y un panel administrativo completo.
- **EN:** Production library platform managing 400+ active members, memberships, book loans, due-date reminders, and a 10,000+ book digital catalog alongside news, events, workshops, and a full admin dashboard.

## `// key features · funcionalidades`

- **Digital Catalog & Loans / Catálogo y Préstamos:** Searchable catalog of 10,000+ books, loan tracking, and automated email reminders (`nodemailer`).
- **Members & Memberships / Socios y Membresías:** Member registration form, membership management, and Excel export (`exceljs`).
- **Admin Dashboard / Panel Administrativo:** Role-based permissions, news, events, workshops, and image uploads via Cloudinary (`next-cloudinary` + `react-dropzone`).
- **Security & SEO / Seguridad y SEO:** JWT authentication (`jsonwebtoken` / `jose`), `bcrypt` password hashing, Zod validation, and automatic sitemaps (`next-sitemap`).

## `// tech stack`

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, React Icons, React Dropzone
- **Backend & Data:** Prisma ORM 6, PostgreSQL, Zod, ExcelJS, Nodemailer
- **Auth & Media:** JWT (`jsonwebtoken` / `jose`), `bcrypt`, Cloudinary

## `// quick start · instalación`

```bash
# 1. Clone and install dependencies
git clone https://github.com/jzepol/BibliotecaV2.git
cd BibliotecaV2
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Run Prisma migrations
npx prisma migrate dev

# 4. Start development server
npm run dev
```

### Scripts

```bash
npm run dev          # Development server
npm run build        # Production build (+ next-sitemap postbuild)
npm run start        # Start production server
npm run lint         # ESLint
npx prisma studio    # Open Prisma Studio
```

---

<div align="center">
  <sub>Built by <a href="https://jzepoldev.com">Juan Manuel López Garcias</a> · Live at <a href="https://biblioaguero.com.ar">biblioaguero.com.ar</a></sub>
</div>
