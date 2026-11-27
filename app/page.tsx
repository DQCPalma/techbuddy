import { getModules, lessonId, TOTAL_LESSONS } from '@/content';
import { HomeClient, type ModuleSummary } from './_components/home-client';

export default function HomePage() {
  const modules: ModuleSummary[] = getModules().map((m) => ({
    slug: m.slug,
    title: m.title,
    description: m.description,
    logo: m.logo,
    color: m.color,
    lessonIds: m.lessons.map((l) => lessonId(m.slug, l.slug)),
  }));

  return <HomeClient modules={modules} totalLessons={TOTAL_LESSONS} />;
}
