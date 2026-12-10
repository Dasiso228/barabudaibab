import { Link } from '@tanstack/react-router';
import { Check, ChevronRight, Copy, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { articles, editionDate, type Article } from '@/lib/news';
import { Popular, StoryCard } from './news-cards';

export function ArticlePage({ article }: { article: Article }) {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setStatus('Ссылка скопирована'); }
    catch { setStatus('Не удалось скопировать ссылку. Скопируйте адрес из строки браузера.'); }
  }
  async function share() {
    if (!navigator.share) { await copyLink(); return; }
    try { await navigator.share({ title: article.title, url: window.location.href }); setStatus('Ссылка отправлена'); }
    catch (error) { if (error instanceof Error && error.name === 'AbortError') return; setStatus('Не удалось поделиться. Попробуйте скопировать ссылку.'); }
  }
  const related = articles.filter((item) => item.slug !== article.slug && item.categories.some((category) => article.categories.includes(category)));
  const recommendations = related.length ? related.slice(0, 2) : articles.filter((item) => item.slug !== article.slug).slice(0, 2);
  return <main className="site-width"><div className="breadcrumb"><Link to="/">Главная</Link><ChevronRight size={13} /><span>{article.category}</span></div><div className="article-layout"><article><span className="category-label">{article.category}</span><h1 className="article-heading">{article.title}</h1><p className="article-deck">{article.deck}</p><div className="article-byline"><strong>Редакция SKANDAAL24</strong><time dateTime={`2026-12-10T${article.time}:00+02:00`}>{editionDate}, {article.time}</time></div><img className="article-photo" src={article.image} alt={article.alt} /><div className="photo-caption">{article.credit} <a href={article.photoSource} target="_blank" rel="noreferrer" className="underline">Источник</a> · <a href={article.licenseUrl} target="_blank" rel="noreferrer" className="underline">{article.license}</a></div><div className="article-body">{article.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<h2>{article.sectionTitle}</h2>{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<section className="fact-box"><h2>Что известно?</h2><ul className="list-disc pl-5">{article.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul></section><h2>Что дальше?</h2>{article.next.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="demo-notice"><strong>Учебный материал.</strong> SKANDAAL24 — демонстрационный проект. Подтверждённые сведения пересказаны по источникам ниже. Неподтверждённые детали исходного макета, вымышленные цитаты и прогнозы как факты не публикуются. Это не оперативное сообщение о событиях на дату выпуска.</div><section className="sources"><strong>Источники материала</strong><ul className="list-disc pl-5 mt-2 space-y-2">{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ul></section><div className="share-actions"><Button variant="outline" onClick={share}><Share2 />Поделиться</Button><Button variant="outline" onClick={copyLink}>{copied ? <Check /> : <Copy />}{copied ? 'Ссылка скопирована' : 'Скопировать ссылку'}</Button><span role="status" className="share-status">{status}</span></div></div><div className="section-heading"><h2>{related.length ? 'По теме' : 'Другие новости'}</h2><Link to="/" className="text-xs text-primary">Все новости <ChevronRight className="inline" size={13} /></Link></div><div className="lower-grid">{recommendations.map((item) => <StoryCard key={item.slug} article={item} />)}</div></article><Popular /></div></main>;
}
