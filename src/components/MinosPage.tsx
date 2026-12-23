import type { SiteContent } from '@/content/site';
import { Landing } from './landing/Landing';

export function MinosPage({ content }: { content: SiteContent }) {
  return <Landing c={content} />;
}
