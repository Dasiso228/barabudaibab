import { describe, expect, it } from 'vitest';
import { articles, categoryArticles, getArticle, searchArticles } from '@/lib/news';

describe('Editorial catalogue', () => {
  it('contains exactly five requested articles', () => { expect(articles).toHaveLength(5); expect(new Set(articles.map((article) => article.slug)).size).toBe(5); });
  it('places the 70 million euro story first', () => { expect(articles[0]?.slug).toBe('defence-procurement'); expect(articles[0]?.categories).toContain('investigations'); });
  it('finds news by a name regardless of case', () => { expect(searchArticles('ПЕВКУР').map((article) => article.slug)).toEqual(['defence-procurement']); });
  it('requires all entered search words', () => { expect(searchArticles('Лунге сотрудничество').map((article) => article.slug)).toEqual(['inga-toomas-lunge']); expect(searchArticles('Лунге Певкур')).toEqual([]); });
  it('does not return all articles for an empty query', () => { expect(searchArticles('  ')).toEqual([]); });
  it('filters politics and celebrity categories', () => { expect(categoryArticles('politics').map((article) => article.slug)).toEqual(['defence-procurement', 'coalition-crisis', 'kalle-gruntal-court']); expect(categoryArticles('celebrities').map((article) => article.slug)).toEqual(['inga-toomas-lunge']); });
  it('rejects an unknown article', () => { expect(getArticle('missing')).toBeUndefined(); });
});
