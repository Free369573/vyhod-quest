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
    text: "Приветствую тебя, следователь.\n\nМы открываем дело о денежной игре — аудиоквест по книгам Роберта Шейнфилда «Думай как бедный» и «Играй как богатый».\n\nШесть дней. По 10 минут в день: голос, зеркало-тест и одно маленькое задание. Первые три уровня открыты сразу — следствие не любит ожиданий.\n\nДальше выбор делаешь ты: что оставить, а что выпустить из игры.\n\nХочешь продолжить со мной — ниже ссылки на мои продукты и моё пространство ✦",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [[{"text": "Открыть квест ✦", "web_app": {"url": APP_URL}}], [{"text": "Игра «Денежные сценарии» ✦", "url": "https://t.me/razryv_den_scenariy_bot"}], [{"text": "сайт · ЭТАЛОН ✦", "url": "https://www.etalon-stepanova.ru"}], [{"text": "Tg-канал ЭТАЛОН ✦", "url": "https://t.me/Got_etalon"}], [{"text": "Служба заботы ✦", "url": "https://t.me/Zabota_Milana"}]] }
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
