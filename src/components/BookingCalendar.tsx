import { useRef, useState, useLayoutEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { calendarDays, dateLabel, monthAt } from '../lib/calendar';

type Props = { today: string; date: string; choose: (date: string) => void };

export default function BookingCalendar({ today, date, choose }: Props) {
  const [page, setPage] = useState(() => monthAt(date || today, 0));
  const first = monthAt(today, 0);
  const current = page < first ? first : page;
  const base = current === first ? first : monthAt(current, -1);
  const grid = useRef<HTMLDivElement>(null);
  const moveTo = useRef('');
  useLayoutEffect(() => {
    if (!moveTo.current) return;
    grid.current?.querySelector<HTMLButtonElement>(`[data-iso="${moveTo.current}"]`)?.focus();
    moveTo.current = '';
  }, [current]);

  function navigate(event: React.KeyboardEvent, iso: string) {
    const offset = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 })[event.key];
    if (!offset) return;
    event.preventDefault();
    const dest = new Date(iso);
    dest.setUTCDate(dest.getUTCDate() + offset);
    const next = dest.toISOString().slice(0, 10);
    if (next < today) return;
    const month = monthAt(next, 0);
    if (month === current) grid.current?.querySelector<HTMLButtonElement>(`[data-iso="${next}"]`)?.focus();
    else {
      moveTo.current = next;
      setPage(month);
    }
  }

  return (
    <section className="booking-calendar" aria-label="Data de interesse">
      <div className="month-tabs">
        <button disabled={current === first} aria-label="Mês anterior" onClick={() => setPage(monthAt(current, -1))}><ChevronLeft size={19} /></button>
        {[0, 1, 2].map(n => {
          const month = monthAt(base, n);
          return <button key={month} aria-pressed={current === month} onClick={() => setPage(month)}
            aria-label={dateLabel(month, 'long') + ' de ' + month.slice(0,4)}>
            <span className="hidden sm:inline">{dateLabel(month, 'long')}</span>
            <span className="sm:hidden">{dateLabel(month, 'short')}</span>
          </button>;
        })}
        <button aria-label="Próximo mês" onClick={() => setPage(monthAt(current, 1))}><ChevronRight size={19} /></button>
      </div>
      <div className="month-heading">
        <h2 aria-live="polite">{dateLabel(current, 'long')} <small>{current.slice(0, 4)}</small></h2>
        <button onClick={() => { setPage(first); choose(today); }}>Hoje</button>
      </div>
      <div className="day-grid" ref={grid}>
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => <span key={d}>{d}</span>)}
        {calendarDays(current).map(({ iso, current: inMonth, number }) => inMonth ? (
          <button key={iso} data-iso={iso} disabled={iso < today}
            aria-label={dateLabel(iso, 'full')} aria-pressed={iso === date}
            aria-current={iso === today ? 'date' : undefined}
            onKeyDown={e => navigate(e, iso)} onClick={() => choose(iso)}>{number}</button>
        ) : <span key={iso} className="overflow-day" aria-hidden>{number}</span>)}
      </div>
      <div className="calendar-key"><span>Hoje</span><span>Dia escolhido</span></div>
    </section>
  );
}
