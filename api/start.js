// api/start.js — приветствие бота «Выход из денежной игры»

const TOKEN = process.env.VYHOD_BOT_TOKEN;
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;
const APP_URL = process.env.URL_QU;
const PHOTO = process.env.START_QU_PHOTO;

const GREETING = [
  "Здравствуйте, следователь.",
  "",
  "Вы открыли дело о денежной игре — аудиоквест по книгам Роберта Шейнфилда «Думай как бедный» и «Играй как богатый».",
  "",
  "Шесть дней. По 10 минут в день: голос, зеркало и одно маленькое задание. Первые три уровня открыты сразу — следствие не любит ожидания.",
  "",
  "Дальше всё, что найдёте, будет вашим решением: что оставить, а что выпустить из игры.",
  "",
  "Канал, сайт и служба заботы — под кнопками ниже.",
].join("\n");

const BUTTON = {
  inline_keyboard: [
    [{ text: "Открыть квест \u2726", web_app: { url: APP_URL } }],
    [{ text: "ЭТАЛОН \u00b7 сайт \u2726", url: "https://www.etalon-stepanova.ru" }],
    [{ text: "Tg-канал ЭТАЛОН \u2726", url: "https://t.me/Got_etalon" }],
    [{ text: "Служба заботы", url: "https://t.me/Zabota_Milana" }]
  ]
};

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET" && req.method !== "POST") return res.status(405).json({ ok: false });

  let chatId = null;
  if (req.method === "POST" && req.body && req.body.message && req.body.message.chat) {
    chatId = req.body.message.chat.id;
  }
  if (!chatId && req.query.chat_id) chatId = req.query.chat_id;
  if (!chatId) return res.status(200).json({ ok: true, info: "waiting for /start" });

  try {
    const r = await fetch(TELEGRAM_API + "/sendPhoto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, photo: PHOTO, caption: GREETING, reply_markup: BUTTON })
    });
    const data = await r.json();
    if (!data.ok) {
      await fetch(TELEGRAM_API + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: GREETING, reply_markup: BUTTON })
      });
    }
  } catch (e) {
    // молчим — Telegram сам повторит доставку вебхука
  }
  return res.status(200).json({ ok: true });
}
