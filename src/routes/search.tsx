import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { NewsResults } from '@/components/editorial/news-cards';
import { pageHead, searchArticles } from '@/lib/news';

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>): { q?: string } => typeof search['q'] === 'string' ? { q: search['q'] } : {},
  head: () => pageHead('Поиск по новостям', 'Поиск по материалам SKANDAAL24: политика, расследования, общество и знаменитости Эстонии.'),
  component: SearchPage,
});
function SearchPage() {
  const { q = '' } = Route.useSearch();
  const [query, setQuery] = useState(q);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const results = searchArticles(q);
  return <main className="site-width"><div className="section-heading"><h1>Поиск по новостям</h1></div><div className="search-page"><form onSubmit={async (event) => { event.preventDefault(); try { await navigate({ to: '/search', search: { q: query.trim() } }); } catch { setError('Не удалось выполнить поиск. Попробуйте ещё раз.'); } }}><input name="q" aria-label="Поиск по новостям" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Тема, имя или ключевое слово" /><Button type="submit"><Search />Найти</Button></form>{error && <p role="alert">{error}</p>}</div>{q.trim() ? <><p className="text-sm text-muted-foreground">По запросу «{q}» найдено: {results.length}</p><NewsResults items={results} /></> : <p className="empty-results text-muted-foreground">Введите тему или имя для поиска по материалам выпуска.</p>}</main>;
}