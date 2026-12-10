import { createFileRoute, notFound } from '@tanstack/react-router';
import { categories, categoryArticles, pageHead } from '@/lib/news';
import { NewsResults, Popular } from '@/components/editorial/news-cards';
import { NewsTicker } from '@/components/editorial/shell';

export const Route = createFileRoute('/category/$category')({
  loader: ({ params }) => {
    const category = categories.find((item) => item.slug === params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => pageHead(loaderData?.category.name ?? 'Категория не найдена', `Новости Эстонии: ${loaderData?.category.name ?? 'материалы'}. Подборка редакции SKANDAAL24.`),
  component: CategoryPage,
});
function CategoryPage() {
  const { category } = Route.useLoaderData();
  const items = categoryArticles(category.slug);
  return <main className="site-width"><NewsTicker /><div className="section-heading"><h1>{category.name}</h1><small>Материалов: {items.length}</small></div><div className="news-layout"><NewsResults items={items} /><Popular /></div></main>;
}