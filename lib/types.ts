export type UserSummary = {
  id?: number;
  username?: string;
  display_name?: string;
  name?: string;
  avatar?: string;
  avatar_url?: string;
  profile_url?: string;
  score?: number;
  rank?: string;
  following?: boolean;
};

export type FeedItem = {
  id: number | string;
  post_id?: number | string;
  object_id?: number | string;
  type?: 'post' | 'product' | 'article' | 'story' | string;
  label?: string;
  title?: string;
  text?: string;
  excerpt?: string;
  content?: string;
  url?: string;
  image?: string;
  thumbnail?: string;
  created_at?: string;
  human_time?: string;
  author?: UserSummary;
  stats?: {
    likes?: number;
    dislikes?: number;
    comments?: number;
    views?: number;
    followers?: number;
  };
  current_reaction?: string;
};

export type StoryItem = {
  id: number | string;
  type?: 'image' | 'aparat' | 'video' | 'video_aparat' | string;
  title?: string;
  text?: string;
  caption?: string;
  image?: string;
  image_url?: string;
  cover?: string;
  cover_url?: string;
  avatar?: string;
  media_url?: string;
  aparat_url?: string;
  iframe_url?: string;
  embed_url?: string;
  author?: UserSummary;
  stats?: {
    likes?: number;
    comments?: number;
    views?: number;
  };
  current_reaction?: string;
  comments?: unknown[];
};

export type CurrentUser = UserSummary & {
  logged_in?: boolean;
  phone?: string;
  notifications?: number;
};

export type ListResponse<T> = {
  items: T[];
  has_more?: boolean;
  next_cursor?: string | number | null;
  next_page?: number | null;
};
