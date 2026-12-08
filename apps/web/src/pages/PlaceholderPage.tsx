import { SparklesIcon } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import { Page, PageHeader } from '@/components/page';

/** Stand-in for navigation destinations that are not built yet. */
export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <Page>
      <PageHeader title={title} />
      <EmptyState icon={SparklesIcon} title="Coming soon" description={description} />
    </Page>
  );
}
