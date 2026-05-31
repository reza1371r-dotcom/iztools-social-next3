import { Composer } from '@/components/Composer';
import { FeedList } from '@/components/FeedList';
import { Sidebar } from '@/components/Sidebar';
import { StoryRail } from '@/components/StoryRail';
import { TopBar } from '@/components/TopBar';
import { normalizeFeedItem, normalizeList, normalizeStory, normalizeUser } from '@/lib/normalize';
import type { CurrentUser, FeedItem, StoryItem } from '@/lib/types';
import { wpFetch } from '@/lib/wp';

async function getInitialData() {
  const fallback = {
    me: null as CurrentUser | null,
    feed: { items: [], has_more: false, next_cursor: null },
    stories: [] as StoryItem[]
  };

  try {
    const [me, feedRaw, storiesRaw] = await Promise.allSettled([
      wpFetch<unknown>('/me'),
      wpFetch<unknown>('/feed?limit=8'),
      wpFetch<unknown>('/stories?limit=18')
    ]);

    return {
      me: me.status === 'fulfilled' ? normalizeUser(me.value) : null,
      feed: feedRaw.status === 'fulfilled' ? normalizeList<FeedItem>(feedRaw.value, normalizeFeedItem) : fallback.feed,
      stories: storiesRaw.status === 'fulfilled' ? normalizeList<StoryItem>(storiesRaw.value, normalizeStory).items : []
    };
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const { me, feed, stories } = await getInitialData();

  return (
    <>
      <TopBar me={me} />
      <main className="app-shell">
        <StoryRail stories={stories} loggedIn={Boolean(me?.logged_in)} />
        <div className="layout">
          <section className="main-column">
            <Composer me={me} />
            <FeedList initial={feed} />
          </section>
          <Sidebar me={me} />
        </div>
      </main>
    </>
  );
}
