'use client';

import { useEffect, useMemo, useState } from 'react';
import type { StoryItem } from '@/lib/types';

export function StoryViewer({
  stories,
  activeIndex,
  setActiveIndex
}: {
  stories: StoryItem[];
  activeIndex: number | null;
  setActiveIndex: (index: number | null) => void;
}) {
  const [comment, setComment] = useState('');
  const active = activeIndex === null ? null : stories[activeIndex];

  const media = useMemo(() => {
    if (!active) return null;
    const iframe = active.iframe_url || active.embed_url;
    const isVideo = active.type === 'video_aparat' || active.type === 'aparat' || active.type === 'video' || iframe;
    if (isVideo && iframe) {
      return <iframe src={iframe} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen title="story-video" />;
    }
    const img = active.image || active.image_url || active.cover || active.cover_url || active.avatar || active.author?.avatar || active.author?.avatar_url;
    return img ? <img src={img} alt="" /> : <div className="muted story-empty-media">بدون تصویر</div>;
  }, [active]);

  function closeViewer() {
    setComment('');
    setActiveIndex(null);
  }

  function goPrev() {
    setActiveIndex(Math.max(0, (activeIndex ?? 0) - 1));
  }

  function goNext() {
    setActiveIndex(Math.min(stories.length - 1, (activeIndex ?? 0) + 1));
  }

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowLeft') goNext();
      if (e.key === 'ArrowRight') goPrev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, stories.length]);

  useEffect(() => {
    if (!active?.id) return;
    fetch('/api/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ object_id: active.id, object_type: 'story' })
    }).catch(() => undefined);
  }, [active?.id]);

  async function submitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!active?.id || !comment.trim()) return;
    const body = comment.trim();
    setComment('');
    await fetch('/api/story/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ story_id: active.id, comment_content: body })
    }).catch(() => setComment(body));
  }

  const authorAvatar = active?.author?.avatar || active?.author?.avatar_url;

  if (!active) {
    return <div className="story-viewer" />;
  }

  return (
    <div className="story-viewer open" role="dialog" aria-modal="true" onMouseDown={(e) => {
      if (e.target === e.currentTarget) closeViewer();
    }}>
      <div className="story-phone">
        <div className="story-media">{media}</div>
        <div className="story-overlay" />
        <div className="story-viewer-head">
          <div className="story-viewer-user">
            {authorAvatar && <img className="avatar" src={authorAvatar} alt="" />}
            <span>{active.author?.display_name || active.author?.name || 'کاربر'}</span>
          </div>
          <button
            className="story-close"
            type="button"
            aria-label="بستن استوری"
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeViewer();
            }}
          >
            ×
          </button>
        </div>
        <button
          aria-label="استوری قبلی"
          className="story-invisible-nav prev"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
        />
        <button
          aria-label="استوری بعدی"
          className="story-invisible-nav next"
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
        />
        <div className="story-bottom" onMouseDown={(e) => e.stopPropagation()}>
          {(active.caption || active.text) && <div className="story-caption">{active.caption || active.text}</div>}
          <form className="story-comment" onSubmit={submitComment}>
            <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="ارسال پاسخ…" />
            <button type="submit">ارسال</button>
          </form>
        </div>
      </div>
    </div>
  );
}
