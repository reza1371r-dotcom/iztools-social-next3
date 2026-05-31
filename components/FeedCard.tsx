'use client';

import { useState } from 'react';
import type { FeedItem } from '@/lib/types';

export function FeedCard({ item }: { item: FeedItem }) {
  const [likes, setLikes] = useState(item.stats?.likes || 0);
  const [dislikes, setDislikes] = useState(item.stats?.dislikes || 0);
  const [current, setCurrent] = useState(item.current_reaction || '');

  async function react(type: 'like' | 'dislike') {
    const previous = current;
    setCurrent(previous === type ? '' : type);
    if (type === 'like') setLikes((v) => v + (previous === 'like' ? -1 : 1));
    if (type === 'dislike') setDislikes((v) => v + (previous === 'dislike' ? -1 : 1));

    try {
      const res = await fetch('/api/reaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ object_id: item.object_id || item.id, object_type: item.type || 'post', reaction_type: type })
      });
      if (!res.ok) throw new Error('reaction failed');
      const data = await res.json();
      if (typeof data.likes === 'number') setLikes(data.likes);
      if (typeof data.dislikes === 'number') setDislikes(data.dislikes);
      if (typeof data.current === 'string') setCurrent(data.current);
    } catch {
      setCurrent(previous);
      setLikes(item.stats?.likes || 0);
      setDislikes(item.stats?.dislikes || 0);
    }
  }

  const title = item.title || item.author?.display_name || item.author?.name || 'پست اجتماعی';
  const body = item.text || item.excerpt || item.content || '';
  const image = item.image || item.thumbnail;
  const avatar = item.author?.avatar || item.author?.avatar_url;

  return (
    <article className="feed-card card">
      <header className="feed-head">
        {avatar ? <img className="avatar" src={avatar} alt="" /> : <span className="avatar" />}
        <div className="feed-head-info">
          <h3 className="feed-title">{title}</h3>
          <div className="feed-meta">
            {item.author?.display_name || item.author?.name || item.author?.username || 'کاربر'} · {item.human_time || item.created_at || ''}
          </div>
        </div>
        {item.url && <a className="btn btn-soft small" href={item.url} target="_blank">مشاهده</a>}
      </header>

      {body && <div className="feed-body" dangerouslySetInnerHTML={{ __html: body }} />}
      {image && <img className="feed-image" src={image} alt="" loading="lazy" decoding="async" />}

      <footer className="feed-actions">
        <button type="button" className={`action-btn ${current === 'like' ? 'active' : ''}`} onClick={() => react('like')}>👍 {likes}</button>
        <button type="button" className={`action-btn ${current === 'dislike' ? 'active' : ''}`} onClick={() => react('dislike')}>👎 {dislikes}</button>
        <span className="action-btn">💬 {item.stats?.comments || 0}</span>
        <span className="action-btn">👁 {item.stats?.views || 0}</span>
      </footer>
    </article>
  );
}
