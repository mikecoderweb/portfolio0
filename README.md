# Portfolio

React + Vite. Jonli: https://portfolio0-ebon.vercel.app

## Ishga tushirish

Kerak bo'ladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git.

```bash
git clone https://github.com/mikecoderweb/portfolio0.git
cd portfolio0
npm install
npm run dev
```

Sayt: `http://localhost:5173`. Production uchun: `npm run build`, keyin `npm run preview`.

## Aloqa formasi
`api/contact.js` (Vercel funksiyasi) xabarni Telegram'ga yuboradi.
Vercel'da `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` muhit o'zgaruvchilarini kiriting.
Kalitlarni `.env` ga yozish uchun: `bash scripts/telegram-setup.sh`. Qo'lda: `.env.example` ni `.env` ga nusxalab to'ldiring va `npm run dev` ni qayta ishga tushiring.
