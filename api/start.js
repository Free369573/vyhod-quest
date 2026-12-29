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
  "Шесть уровней. На каждом: голос, задание и ключ-озарение. Первые три уровня открыты сразу — следствие не любит ожидания.",
  "",
  "Дальше всё, что найдёте, будет вашим решением: что оставить, а что выпустить из игры.",
  "",
  "Канал и служба заботы — под кнопками ниже.",
].join("\n");

const BUTTON = {
  inline_keyboard: [
    [{ text: "Открыть квест ✦", web_app: { url: APP_URL } }],
    [{ text: "Tg-канал ЭТАЛОН ✦", url: "https://t.me/Got_etalon" }],
    [{ text: "Служба заботы", url: "https://t.me/Zabota_Milana" }]
  ]
};

async function reply(chatId) {
  const path = PHOTO ? "/sendPhoto" : "/sendMessage";
  const body = PHOTO
    ? { chat_id: chatId, photo: PHOTO, caption: GREETING, reply_markup: BUTTON }
    : { chat_id: chatId, text: GREETING, reply_markup: BUTTON };
  await fetch(TELEGRAM_API + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

export default async function handler(req, res) {
  try {
    const update = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const msg = update && update.message;
    if (msg && msg.chat) {
      const text = msg.text || "";
      if (text === "/start" || !text.startsWith("/")) {
        await reply(msg.chat.id);
      }
    }
  } catch (e) {
    // молча: Telegram повторит уведомление
  }
  res.status(200).json({ ok: true });
}
