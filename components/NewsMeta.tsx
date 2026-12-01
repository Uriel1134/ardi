import type { NewsItem } from '@/lib/data';

export default function NewsMeta({ n }: { n: NewsItem }) {
  return (
    <div className="post-meta">
      <b>{n.category || 'Note'}</b>
      <span>{n.date}</span>
      <span>{n.readTime}</span>
    </div>
  );
}
