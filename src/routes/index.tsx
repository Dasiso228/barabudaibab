import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { articles, pageHead } from "@/lib/news";
import { NewsTicker } from "@/components/editorial/shell";
import { LeadStory, Popular, StoryCard } from "@/components/editorial/news-cards";
export const Route = createFileRoute("/")({
  head: () => pageHead('Главные новости Эстонии', 'SKANDAAL24: оборонные закупки, политическая коалиция, Mallukas и истории знаменитостей. Учебный выпуск от 10 декабря 2026 года.'),
  component: Index,
});
function Index() {
  const lead = articles[0];
  if (!lead) return null;
  return (
    <main className="site-width">
      <NewsTicker />
      <section aria-labelledby="project-team" className="mt-6 border-l-4 border-primary bg-muted px-5 py-5 md:px-7">
        <h2 id="project-team" className="font-display text-2xl font-semibold text-primary">Команда проекта</h2>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-base font-semibold text-foreground">
          {['Анастасия Московая', 'Александра Голикова', 'Камилла Бурмейстер', 'Алсу Аллахвердиева', 'Каролина Подвернюк'].map((name) => <li key={name}>{name}</li>)}
        </ul>
      </section>
      <div className="section-heading"><h1>Сегодня в центре внимания</h1><small>Четверг, 10 декабря 2026</small></div>
      <div className="news-layout"><div><div className="lead-grid"><LeadStory article={lead} /><div className="side-stories">{articles.slice(1, 3).map((article) => <StoryCard key={article.slug} article={article} />)}</div></div><div className="section-heading"><h2>Политика и общество</h2><span className="flex items-center gap-2 text-xs text-muted-foreground">Последние материалы <ArrowRight size={14} /></span></div><div className="lower-grid">{articles.slice(3).map((article) => <StoryCard key={article.slug} article={article} summary />)}</div></div><Popular /></div>
    </main>
  );
}
