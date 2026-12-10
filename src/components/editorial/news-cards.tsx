import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { articles, type Article } from '@/lib/news';

export function StoryMeta({ article }: { article: Article }) {
  return <div className="story-meta"><span>10 декабря, {article.time}</span><span className="flex items-center gap-1"><Clock3 size={11} /> 4 мин.</span></div>;
}
export function StoryCard({ article, summary = false }: { article: Article; summary?: boolean }) {
  return <article className="story-card"><Link to="/article/$slug" params={{ slug: article.slug }} tabIndex={-1} aria-hidden="true"><img className="news-image" src={article.image} alt="" loading="lazy" /></Link><span className="category-label">{article.category}</span><Link to="/article/$slug" params={{ slug: article.slug }}><h2 className="story-title">{article.title}</h2></Link>{summary && <p className="story-summary">{article.deck}</p>}<StoryMeta article={article} /></article>;
}
export function LeadStory({ article }: { article: Article }) {
  return <article className="lead-story"><img src={article.image} alt={article.alt} fetchPriority="high" /><div className="lead-text"><span className="category-label">Главная история · Расследования</span><Link to="/article/$slug" params={{ slug: article.slug }}><h2>{article.title}</h2></Link><p>Закупки для Украины, выбор поставщика и вопросы, на которые ждут ответа.</p><StoryMeta article={article} /></div></article>;
}
export function Popular() {
  return <aside className="popular"><h2 className="popular-heading">Самое читаемое <ArrowUpRight className="inline ml-2 text-primary" size={18} /></h2>{articles.map((article, index) => <Link key={article.slug} to="/article/$slug" params={{ slug: article.slug }} className="popular-item"><span className="popular-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{article.title}</h3><small>{article.category}</small></div></Link>)}<div className="editor-note"><strong>В центре внимания — Эстония</strong>Политика, общество и истории, о которых говорят. Подборка редакции учебного проекта.</div></aside>;
}
export function NewsResults({ items }: { items: Article[] }) {
  if (!items.length) return <div className="empty-results"><h2 className="font-display text-2xl">Ничего не найдено</h2><p className="text-sm text-muted-foreground mt-3">Попробуйте другое слово: «Певкур», «коалиция» или «Лунге».</p></div>;
  return <div className="results-grid">{items.map((article) => <StoryCard key={article.slug} article={article} summary />)}</div>;
}
