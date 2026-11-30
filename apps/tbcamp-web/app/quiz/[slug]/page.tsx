import { Quiz } from './Quiz';

export default async function QuizPage({ params }: PageProps<'/quiz/[slug]'>) {
  const { slug } = await params;
  return <Quiz slug={slug} />;
}
