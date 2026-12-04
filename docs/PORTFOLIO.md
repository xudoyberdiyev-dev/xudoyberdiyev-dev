# Portfolio

TanStack Start (SSR) · React 19 · TypeScript · Tailwind CSS v4 · Motion

```sh
npm install
npm run dev      # http://localhost:3000
npm run build
npm run preview
npm start        # production server (build dan keyin)
```

## Kontentni qayerda tahrirlash

| Fayl | Nima bor |
| --- | --- |
| `src/data/site.ts` | Ism-familiya, rasm, CV, email, GitHub, LinkedIn, Telegram, domen |
| `src/data/projects.ts` | 11 ta loyiha (status, mijoz, rol, davr, raqamlar, havolalar, skrinshotlar) |
| `src/data/profile.ts` | Tajriba, texnologiyalar, fikrlar (testimonials) |
| `public/images/projects/<id>/` | Loyiha skrinshotlari |
| `public/cv.pdf`, `public/photo.jpg` | CV va rasm |
| `public/og.png` | Telegram/LinkedIn'da ulashilganda chiqadigan rasm |

`npm run dev` da sahifaning pastki chap burchagida **"To'ldirish kerak"** paneli
chiqadi: u nimalar hali to'ldirilmaganini ko'rsatadi (production'ga chiqmaydi).

### Draft qoidasi

`draft: true` belgili loyihalar faqat dev rejimida ko'rinadi, production
saytda **yashirin**. Loyihani to'ldirgach `draft: true` ni o'chiring.
Bo'sh havolalar (`""`) ham saytda ko'rsatilmaydi — soxta ma'lumot chiqmaydi.

## Sahifalar

- `/` — bosh sahifa: Hero, Work, About, Stack, Experience, Testimonials (faqat haqiqiylari bo'lsa), Contact
- `/projects/<id>` — har bir loyiha uchun alohida sahifa (o'z og:image va SEO bilan)
- `/sitemap.xml` — draft bo'lmagan loyihalar avtomatik qo'shiladi

## Contact formasi → Telegram

`.env.example` ni `.env` ga nusxalang va `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` ni yozing.
Token faqat serverda ishlatiladi (`src/lib/contact.ts`). Spam-botlar uchun honeypot bor.

## Deploy

SSR yoqilgan, shuning uchun Node server kerak (Railway, Render, VPS):
`npm run build` → `npm start` (`PORT` env o'zgaruvchisi bilan port tanlanadi). Domen o'zgarsa: `src/data/site.ts → url`
va `public/robots.txt`.
