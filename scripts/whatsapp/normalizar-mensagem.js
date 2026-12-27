// Nó "Normalizar mensagem" (Code, Run Once for All Items).
// O WhatsApp Trigger entrega um item por evento, com a lista "messages".
// Devolve um item por mensagem recente de texto ou de mídia.
// Ignora eventos de status (sem "messages") e mensagens com mais de 24 h.

const MEDIA = ['audio', 'image', 'video', 'document'];
const out = [];

for (const { json: event } of $input.all()) {
  const messages = Array.isArray(event.messages) ? event.messages : [];
  if (!messages.length || event.messaging_product !== 'whatsapp') continue;

  const profile = event.contacts && event.contacts[0] && event.contacts[0].profile;
  const name = (profile && profile.name) || '';
  const phoneNumberId = (event.metadata && event.metadata.phone_number_id) || '';

  for (const msg of messages) {
    if (!msg || !/^\d{10}$/.test(String(msg.timestamp))) continue;
    const ageHours = (Date.now() / 1000 - Number(msg.timestamp)) / 3600;
    if (ageHours < 0 || ageHours >= 24) continue;

    const from = String(msg.from || '');
    if (!/^\d{7,15}$/.test(from) || !/^(?:TESTE|\d{1,32})$/.test(phoneNumberId)) continue;
    if (typeof msg.id !== 'string' || !msg.id.trim() || msg.id.length > 256) continue;

    const type = String(msg.type || '');
    const base = { from, name, phoneNumberId, messageId: String(msg.id || '') };

    if (type === 'text') {
      const text = String((msg.text && msg.text.body) || '').trim();
      if (text && text.length <= 4096) out.push({ json: Object.assign(base, { text, isMedia: false }) });
    } else if (MEDIA.indexOf(type) >= 0) {
      out.push({ json: Object.assign(base, { text: '', isMedia: true }) });
    }
  }
}

return out;
