import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { articles, categories, editionDate } from '@/lib/news';

export function Wordmark() {
  return <Link to="/" aria-label="SKANDAAL24 — главная"><div className="wordmark">SKANDAAL<span>24</span></div></Link>;
}
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return <header className="site-width">
    <div className="utility-line"><span>Четверг, {editionDate} <span className="ml-3">Таллинн, Эстония</span></span><span>Независимый взгляд. Громкие истории.</span></div>
    <div className="masthead">
      <div><Wordmark /><div className="tagline">ГЛАВНЫЕ СКАНДАЛЫ. ГРОМКИЕ ИСТОРИИ.</div></div>
      <div className="header-meta"><span>Русскоязычный таблоид Эстонии</span><span className="border-l border-border pl-6 text-muted-foreground">№ 27 / 10.12.2026</span><Button variant="ghost" size="icon" title={searchOpen ? 'Закрыть поиск' : 'Поиск по новостям'} aria-label={searchOpen ? 'Закрыть поиск' : 'Поиск по новостям'} onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X /> : <Search />}</Button><Button variant="ghost" size="icon" className="mobile-menu-button" title="Меню" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>
    {searchOpen && <form className="search-panel" onSubmit={async (event) => { event.preventDefault(); try { await navigate({ to: '/search', search: { q: query.trim() } }); setSearchOpen(false); } catch { setSearchError('Не удалось открыть поиск. Попробуйте ещё раз.'); } }}><Search size={20} /><input aria-label="Поиск по новостям" name="q" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по новостям…" autoFocus /><Button type="submit">Найти</Button>{searchError && <span role="alert">{searchError}</span>}</form>}
    <nav aria-label="Основная навигация" className={`navigation ${menuOpen ? 'open' : ''}`}>
      <Link to="/" className={pathname === '/' ? 'active' : ''} onClick={() => setMenuOpen(false)}>Главная</Link>
      {categories.map((category) => <Link key={category.slug} to="/category/$category" params={{ category: category.slug }} className={pathname === `/category/${category.slug}` ? 'active' : ''} onClick={() => setMenuOpen(false)}>{category.name}</Link>)}
      <span className="nav-edition">ЭСТОНИЯ В ЦЕНТРЕ ВНИМАНИЯ</span>
    </nav>
  </header>;
}
export function NewsTicker() {
  const first = articles[0];
  if (!first) return null;
  return <div className="ticker"><span className="ticker-label">Главные новости</span><Link to="/article/$slug" params={{ slug: first.slug }}>70 миллионов евро: вопросы к оборонным закупкам Эстонии</Link><ArrowRight size={16} /></div>;
}
export function Footer() {
  return <footer className="footer"><div className="site-width"><div className="footer-top"><Wordmark /><nav aria-label="Категории внизу страницы" className="footer-links">{categories.map((category) => <Link key={category.slug} to="/category/$category" params={{ category: category.slug }}>{category.name}</Link>)}</nav></div><div className="footer-bottom"><div>© 2026 SKANDAAL24. Русскоязычное издание об Эстонии.<br />Материалы подготовлены редакцией учебного проекта.</div><div className="max-w-lg">Демонстрационный учебный проект, не действующее СМИ. Материалы основаны на предоставленном задании и указанных источниках. Дата выпуска — 10 декабря 2026 года.</div></div></div></footer>;
}
