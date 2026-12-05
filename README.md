# Portfolio

React + Vite. Jonli: https://portfolio0-ebon.vercel.app

## Işga tuşiriş

Kerak böladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git.

```bash
git clone https://github.com/mikecoderweb/portfolio0.git
cd portfolio0
npm install
npm run dev
```

Sayt: `http://localhost:5173`. Production uçun: `npm run build`, keyin `npm run preview`.

## Aloqa formasi
`api/contact.js` (Vercel funksiyasi) xabarni Telegram'ga yuboradi.
Vercel'da `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` muhit özgaruvçilarini kiriting.
Kalitlarni `.env` ga yoziş uçun: `bash scripts/telegram-setup.sh`. Qölda: `.env.example` ni `.env` ga nusxalab töldiring va `npm run dev` ni qayta işga tuşiring.
