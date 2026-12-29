export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const update = req.body || {};
  const msg = update.message || {};
  const chat = msg.chat || {};
  const text = (msg.text || '').trim();

  // Отвечаем только на /start — остальное молча пропускаем
  if (!/^\/start(@\S+)?(\s|$)/.test(text)) return res.status(200).json({ ok: true });

  const TOKEN = process.env.VYHOD_BOT_TOKEN;
  const URL_QU = process.env.URL_QU || 'https://vyhod-quest.vercel.app';
  if (!TOKEN) return res.status(200).json({ ok: true });

  const greeting = [
    'Приветствую тебя, следователь.',
    '',
    'Мы открываем дело о денежной игре — аудиоквест по книгам Роберта Шейнфилда.',
    '',
    'Шесть дней. По 10 минут в день: голос, зеркало-тест и одно маленькое задание. Первые три уровня открыты сразу — следствие не любит ожидания.',
    '',
    'Дальше выбор делаешь ты: что оставить, а что выпустить из игры.',
    '',
    'Хочешь продолжить со мной — ниже ссылки на мои продукты и моё пространство ✦'
  ].join('\n');

  const keyboard = {
    inline_keyboard: [
      [{ text: 'Открыть квест ✦', web_app: { url: URL_QU } }],
      [{ text: 'Игра «Денежные сценарии» ✦', url: 'https://t.me/razryv_den_scenariy_bot' }],
      [{ text: 'ЭТАЛОН · сайт ✦', url: 'https://www.etalon-stepanova.ru' }],
      [{ text: 'Tg-канал ЭТАЛОН ✦', url: 'https://t.me/Got_etalon' }],
      [{ text: 'Служба заботы ✦', url: 'https://t.me/Zabota_Milana' }]
    ]
  };

  try {
    await fetch('https://api.telegram.org/bot' + TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chat.id,
        text: greeting,
        reply_markup: keyboard,
        link_preview_options: { is_disabled: true }
      })
    });
  } catch (e) {
    // молча: Telegram сам повторит доставку обновления
  }

  return res.status(200).json({ ok: true });
}
