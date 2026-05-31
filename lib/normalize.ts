import type { CurrentUser, FeedItem, ListResponse, StoryItem, UserSummary } from './types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function pickString(source: unknown, keys: string[], fallback = ''): string {
  if (!isRecord(source)) return fallback;
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value;
    if (isRecord(value)) {
      const nested = pickString(value, ['url', 'src', 'source_url', 'full', 'medium', 'thumbnail'], '');
      if (nested) return nested;
    }
  }
  return fallback;
}

function pickNumber(source: unknown, keys: string[], fallback = 0): number {
  if (!isRecord(source)) return fallback;
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'number') return value;
    if (typeof value === 'string' && value.trim() && !Number.isNaN(Number(value))) return Number(value);
  }
  return fallback;
}

function getMetrics(source: unknown) {
  const metrics = isRecord(source) && isRecord(source.metrics) ? source.metrics : {};
  const stats = isRecord(source) && isRecord(source.stats) ? source.stats : {};
  return {
    likes: pickNumber(metrics, ['likes', 'like'], pickNumber(stats, ['likes', 'like'], 0)),
    dislikes: pickNumber(metrics, ['dislikes', 'dislike'], pickNumber(stats, ['dislikes', 'dislike'], 0)),
    comments: pickNumber(metrics, ['comments', 'comment_count'], pickNumber(stats, ['comments', 'comment_count'], 0)),
    views: pickNumber(metrics, ['views', 'view_count'], pickNumber(stats, ['views', 'view_count'], 0)),
    followers: pickNumber(metrics, ['followers'], pickNumber(stats, ['followers'], 0))
  };
}

export function normalizeUser(raw: unknown): CurrentUser | null {
  if (!isRecord(raw)) return null;
  const data = isRecord(raw.user) ? raw.user : raw;
  const logged = raw.logged_in ?? data.logged_in;
  return {
    id: pickNumber(data, ['id'], 0) || undefined,
    username: pickString(data, ['username', 'user_login', 'slug']),
    display_name: pickString(data, ['display_name', 'name', 'full_name']),
    name: pickString(data, ['name', 'display_name', 'full_name']),
    avatar: pickString(data, ['avatar', 'avatar_url', 'photo', 'image']),
    avatar_url: pickString(data, ['avatar_url', 'avatar', 'photo', 'image']),
    profile_url: pickString(data, ['profile_url', 'url']),
    score: pickNumber(data, ['score'], 0),
    rank: pickString(data, ['rank']),
    following: Boolean(data.following),
    logged_in: logged === true || Boolean(pickNumber(data, ['id'], 0)),
    phone: pickString(data, ['phone']),
    notifications: pickNumber(data, ['notifications'], 0)
  };
}

export function normalizeAuthor(raw: unknown): UserSummary | undefined {
  const user = normalizeUser(raw);
  if (!user) return undefined;
  return user;
}

export function normalizeStory(raw: unknown): StoryItem {
  const data = isRecord(raw) ? raw : {};
  const author = normalizeAuthor(data.author);
  const type = pickString(data, ['type', 'story_type'], 'image');
  const image = pickString(data, ['image', 'image_url', 'media_url', 'full_url', 'url']);
  const cover = pickString(data, ['cover', 'cover_url', 'thumb_url', 'thumbnail', 'thumbnail_url'], image || author?.avatar || author?.avatar_url || '');
  const iframe = pickString(data, ['iframe_url', 'embed_url', 'aparat_embed_url']);
  const stats = getMetrics(data);
  return {
    id: (data.id as string | number) || (data.post_id as string | number) || '',
    type,
    title: pickString(data, ['title']),
    text: pickString(data, ['text', 'content']),
    caption: pickString(data, ['caption', 'content', 'text']),
    image,
    image_url: image,
    cover,
    cover_url: cover,
    avatar: pickString(data, ['avatar', 'avatar_url']) || author?.avatar || author?.avatar_url,
    media_url: pickString(data, ['media_url']),
    aparat_url: pickString(data, ['aparat_url']),
    iframe_url: iframe,
    embed_url: iframe,
    author,
    stats: { likes: stats.likes, comments: stats.comments, views: stats.views },
    current_reaction: pickString(data, ['current_reaction']),
    comments: Array.isArray(data.comments) ? data.comments : []
  };
}

export function normalizeFeedItem(raw: unknown): FeedItem {
  const data = isRecord(raw) ? raw : {};
  const author = normalizeAuthor(data.author);
  const metrics = getMetrics(data);
  const id = (data.object_id as string | number) || (data.post_id as string | number) || (data.id as string | number) || '';
  const type = pickString(data, ['object_type', 'type'], 'post');
  const image = pickString(data, ['image', 'image_url', 'thumbnail', 'thumb_url', 'thumbnail_url']);
  return {
    id,
    post_id: data.post_id as number | string | undefined,
    object_id: data.object_id as number | string | undefined,
    type,
    label: pickString(data, ['label']),
    title: pickString(data, ['title']) || pickString(data, ['label']) || author?.display_name || author?.name,
    text: pickString(data, ['text', 'content', 'excerpt']),
    excerpt: pickString(data, ['excerpt']),
    content: pickString(data, ['content']),
    url: pickString(data, ['url', 'permalink']),
    image,
    thumbnail: image,
    created_at: pickString(data, ['created_at', 'date']),
    human_time: pickString(data, ['human_time', 'date']),
    author,
    stats: metrics,
    current_reaction: pickString(data, ['current_reaction'])
  };
}

export function normalizeList<T>(payload: unknown, mapper?: (raw: unknown) => T): ListResponse<T> {
  if (Array.isArray(payload)) {
    return { items: mapper ? payload.map(mapper) : (payload as T[]), has_more: false, next_cursor: null };
  }

  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>;
    const rawItems = data.items ?? data.data ?? data.results ?? data.feed ?? data.stories ?? [];
    const items = Array.isArray(rawItems) ? rawItems : [];
    return {
      items: mapper ? items.map(mapper) : (items as T[]),
      has_more: Boolean(data.has_more ?? data.more ?? data.hasMore),
      next_cursor: (data.next_cursor ?? data.nextCursor ?? data.cursor ?? data.next_page ?? null) as string | number | null,
      next_page: (data.next_page ?? null) as number | null
    };
  }

  return { items: [], has_more: false, next_cursor: null };
}

export function safeText(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}
