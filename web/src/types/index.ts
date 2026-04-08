export type UserRole = "USER" | "ADMIN";

export interface AuthResponse {
  token: string;
  username: string;
  nickname: string;
  role: UserRole;
}

export interface DemoVideo {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  coverUrl: string;
  videoUrl: string;
  demoType: string;
  status: string;
  isFeatured: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface PostSummary {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorName: string;
  createdAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  status: string;
  isPinned: boolean;
}

export interface CommentData {
  id: number;
  content: string;
  authorName: string;
  createdAt: string;
  status: string;
}

export interface PostDetail {
  id: number;
  title: string;
  content: string;
  category: string;
  tags: string[];
  authorName: string;
  createdAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  status: string;
  comments: CommentData[];
}

export interface SiteHomeData {
  heroTitle: string;
  heroSubtitle: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  featuredVideo?: DemoVideo;
  hotPosts: PostSummary[];
}

export interface SiteAboutData {
  title: string;
  summary: string;
  scenarios: string[];
  stack: string[];
}

export interface UserProfile {
  id: number;
  username: string;
  nickname: string;
  avatarUrl?: string;
  role: UserRole;
}

export interface AdminDashboard {
  postCount: number;
  commentCount: number;
  onlineVideoCount: number;
  featuredVideoTitle: string;
  pendingPostCount: number;
}

export interface SiteSetting {
  id: number;
  settingKey: string;
  settingValue: string;
}

export interface AdminPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  authorName: string;
  createdAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  status: string;
  isPinned: boolean;
}

export interface AdminComment {
  id: number;
  postId: number;
  postTitle: string;
  authorName: string;
  content: string;
  status: string;
  createdAt: string;
}

export interface ApiPage<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
}
