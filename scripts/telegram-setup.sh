#!/usr/bin/env bash
# Asks for the bot token (hidden), finds your chat id and writes .env
set -euo pipefail
cd "$(dirname "$0")/.."

echo "Avval Telegram'da botingizga /start yozing."
read -rsp "Bot token (ekranda ko'rinmaydi): " token
echo

chat_id=$(curl -s "https://api.telegram.org/bot${token}/getUpdates" |
  node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s);const m=(r.result||[]).reverse().find(u=>u.message&&u.message.chat.type==="private");if(m)console.log(m.message.chat.id)})')

if [ -z "$chat_id" ]; then
  echo "Chat topilmadi. Token to'g'riligini tekshiring, botga /start yozib qayta ishga tushiring."
  exit 1
fi

umask 077
printf 'TELEGRAM_BOT_TOKEN=%s\nTELEGRAM_CHAT_ID=%s\n' "$token" "$chat_id" > .env

curl -s -o /dev/null "https://api.telegram.org/bot${token}/sendMessage" \
  --data-urlencode "chat_id=${chat_id}" --data-urlencode "text=Portfolio formasi ulandi."
echo ".env yozildi. Telegram'ga sinov xabari keldimi, tekshiring."
echo "Endi shu ikki qiymatni Vercel'ga ham kiriting (.env faylidan nusxalang)."
