import { Moon, Sun } from 'lucide-react';
import { useState } from 'react';

export default function ThemeSwitch() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const label = dark ? 'Usar tema pastel' : 'Usar tema escuro';
  function toggle() {
    const next = dark ? 'pastel' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#fff3f8' : '#22192e');
    setDark(!dark);
    try { localStorage.setItem('vb-theme', next); } catch { /* Navegação sem persistência. */ }
  }
  return (
    <button type="button" className="theme-switch" aria-label={label} title={label} onClick={toggle}>
      {dark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
    </button>
  );
}
