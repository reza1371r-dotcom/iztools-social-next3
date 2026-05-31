'use client';

import { useState } from 'react';
import type { FeedItem, ListResponse } from '@/lib/types';
import { normalizeFeedItem, normalizeList } from '@/lib/normalize';
import { FeedCard } from './FeedCard';

export function FeedList({ initial }: { initial: ListResponse<FeedItem> }) {
  const [items, setItems] = useState<FeedItem[]>(initial.items || []);
  const [cursor, setCursor] = useState<string | number | null | undefined>(initial.next_cursor ?? initial.next_page ?? 2);
  const [hasMore, setHasMore] = useState(Boolean(initial.has_more ?? initial.next_cursor ?? initial.next_page));
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/feed?page=${encodeURIComponent(String(cursor || 2))}`);
      const raw = await res.json();
      const data = normalizeList<FeedItem>(raw, normalizeFeedItem);
      setItems((prev) => [...prev, ...(data.items || [])]);
      setCursor(data.next_cursor ?? data.next_page ?? null);
      setHasMore(Boolean(data.has_more ?? data.next_cursor ?? data.next_page));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="feed">
      {items.length === 0 && <div className="card card-pad muted">هنوز آیتمی در فید وجود ندارد.</div>}
      {items.map((item) => <FeedCard key={`${item.type || 'item'}-${item.id}`} item={item} />)}
      {hasMore && <button type="button" className="btn load-more" disabled={loading} onClick={loadMore}>{loading ? 'در حال دریافت…' : 'نمایش موارد بیشتر'}</button>}
    </section>
  );
}
