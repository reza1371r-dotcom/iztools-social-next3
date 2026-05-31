'use client';

import { useMemo, useState } from 'react';
import type { StoryItem } from '@/lib/types';
import { buildSsoLoginUrl } from '@/lib/login-url';
import { StoryViewer } from './StoryViewer';

export function StoryRail({ stories, loggedIn }: { stories: StoryItem[]; loggedIn?: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visibleStories = useMemo(() => stories || [], [stories]);

  return (
    <>
      <section className="story-rail card" aria-label="استوری‌ها">
        <button
          type="button"
          className="story-button story-add"
          onClick={() => {
            if (!loggedIn) window.location.href = buildSsoLoginUrl('/stories/create');
            else window.location.href = '/stories/create';
          }}
        >
          <span className="story-ring"><span className="story-ring-inner">+</span></span>
          <span className="story-label">استوری شما</span>
        </button>

        {visibleStories.map((story, index) => {
          const img = story.cover || story.cover_url || story.image || story.image_url || story.avatar || story.author?.avatar || story.author?.avatar_url;
          const isVideo = story.type === 'video_aparat' || story.type === 'aparat' || story.type === 'video' || story.iframe_url || story.embed_url;
          return (
            <button type="button" className="story-button" key={String(story.id)} onClick={() => setActiveIndex(index)}>
              <span className="story-ring">
                <span className="story-ring-inner">
                  {img ? <img src={img} alt="" loading="lazy" decoding="async" /> : <span>▶</span>}
                  {isVideo && <span className="story-play-badge">▶</span>}
                </span>
              </span>
              <span className="story-label">{story.author?.display_name || story.author?.name || story.title || 'استوری'}</span>
            </button>
          );
        })}
      </section>

      <StoryViewer stories={visibleStories} activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
    </>
  );
}
