import { createFileRoute, notFound } from '@tanstack/react-router';
import { getArticle, pageHead } from '@/lib/news';
import { ArticlePage } from '@/components/editorial/article-page';

export const Route = createFileRoute('/article/$slug')({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article;
    const head = pageHead(article?.title ?? 'Материал не найден', article?.deck ?? 'Материал SKANDAAL24 не найден.');
    return { meta: [...head.meta.filter((meta) => !('property' in meta && meta.property === 'og:type')), { property: 'og:type', content: 'article' }] };
  },
  component: ArticleRoute,
});
function ArticleRoute() {
  const { article } = Route.useLoaderData();
  return <ArticlePage article={article} />;
}