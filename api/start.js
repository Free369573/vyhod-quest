// Telegram webhook: приветствие квеста «Выход из денежной игры»
const TOKEN = process.env.VYHOD_BOT_TOKEN;
const APP_URL = process.env.URL_QU || 'https://vyhod-quest.vercel.app';

export default async function handler(req, res) {
  res.status(200).send('ok');
  if (req.method !== 'POST' || !TOKEN) return;

  let update;
  try { update = (typeof req.body === 'string') ? JSON.parse(req.body) : req.body; }
  catch (e) { return; }

  const msg = update && update.message;
  if (!msg || !msg.text) return;
  const cmd = (msg.text || '').trim().split(' ')[0].split('@')[0].toLowerCase();
  if (cmd !== '/start' && cmd !== '/go') return;

  const payload = {
    chat_id: msg.chat.id,
    text: "✦ Выход из денежной игры — аудиоквест по книгам Роберта Шейнфилда.\n\nШесть дней по 10 минут: голос, зеркало и одно маленькое задание в каждом. Первые три уровня открыты сразу — следствие не любит ожидания.\n\nДальше всё, что найдёте, будет вашим решением: что оставить, а что выпустить из своей жизни. Канал и служба заботы — под сообщением.",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [[{"text": "Открыть квест ✦", "web_app": {"url": "https://vyhod-quest.vercel.app"}}], [{"text": "Игра «Денежные сценарии» ✦", "url": "https://t.me/USERNAME_IGRY"}], [{"text": "сайт · ЭТАЛОН ✦", "url": "https://www.etalon-stepanova.ru"}], [{"text": "Tg-канал ЭТАЛОН ✦", "url": "https://t.me/Got_etalon"}], [{"text": "Служба заботы ✦", "url": "https://t.me/Zabota_Milana"}]] }
  };

  try {
    const r = await fetch('https://api.telegram.org/bot' + TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!r.ok) {
      console.error('sendMessage failed:', r.status, await r.text().catch(() => ''));
    }
  } catch (e) {
    console.error('sendMessage error:', e);
  }
}
