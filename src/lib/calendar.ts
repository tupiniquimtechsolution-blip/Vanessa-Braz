const localClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function salonClock(now = new Date()) {
  const [date, time] = localClock.format(now).split(' ');
  return { date, time };
}

// Os valores ISO representam dias civis. A aritmética em UTC evita desvios de fuso no dispositivo.
export function monthAt(date: string, delta: number) {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1 + delta, 1)).toISOString().slice(0, 10);
}

export function calendarDays(first: string) {
  const start = new Date(first);
  const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = start.getUTCDay();
  return Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, i) => {
    const day = new Date(start);
    day.setUTCDate(i - offset + 1);
    return { iso: day.toISOString().slice(0, 10), number: day.getUTCDate(), current: i >= offset && i < offset + count };
  });
}

export function dateLabel(iso: string, style: 'short' | 'long' | 'full') {
  return new Date(iso).toLocaleDateString('pt-BR', {
    timeZone: 'UTC', ...(style === 'full' ? { dateStyle: 'full' } : { month: style }),
  }).replace(/\.$/, '');
}
