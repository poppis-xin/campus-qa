import type {
  AdminComment,
  AdminDashboard,
  AdminPost,
  ApiPage,
  AuthResponse,
  DemoVideo,
  PostDetail,
  PostSummary,
  SiteAboutData,
  SiteHomeData,
  SiteSetting,
  UserProfile,
} from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api";

interface RequestOptions extends RequestInit {
  token?: string;
}

async function request<T>(path: string, options?: RequestOptions): Promise<T> {
  const headers = new Headers(options?.headers ?? {});
  headers.set("Content-Type", "application/json");
  if (options?.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    return (await response.json()) as T;
  }

  return {} as T;
}

export function fetchHomeData(): Promise<SiteHomeData> {
  return request<SiteHomeData>("/site/home");
}

export function fetchAboutData(): Promise<SiteAboutData> {
  return request<SiteAboutData>("/site/about");
}

export function fetchVideos(): Promise<DemoVideo[]> {
  return request<DemoVideo[]>("/videos");
}

export function fetchFeaturedVideo(): Promise<DemoVideo> {
  return request<DemoVideo>("/videos/featured");
}

export function fetchPosts(query?: {
  keyword?: string;
  category?: string;
  sort?: string;
  page?: number;
  size?: number;
}): Promise<ApiPage<PostSummary>> {
  const search = new URLSearchParams();
  if (query?.keyword) search.set("keyword", query.keyword);
  if (query?.category) search.set("category", query.category);
  if (query?.sort) search.set("sort", query.sort);
  if (query?.page !== undefined) search.set("page", query.page.toString());
  if (query?.size !== undefined) search.set("size", query.size.toString());
  const suffix = search.toString() ? `?${search.toString()}` : "";
  return request<ApiPage<PostSummary>>(`/community/posts${suffix}`);
}

export function fetchPostDetail(id: number): Promise<PostDetail> {
  return request<PostDetail>(`/community/posts/${id}`);
}

export function createPost(
  token: string,
  payload: { title: string; content: string; category: string; tags: string[] },
): Promise<PostSummary> {
  return request<PostSummary>("/community/posts", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export function createComment(
  token: string,
  postId: number,
  payload: { content: string },
): Promise<void> {
  return request<void>(`/community/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export function loginUser(payload: { username: string; password: string }): Promise<AuthResponse> {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function registerUser(payload: {
  username: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchProfile(token: string): Promise<UserProfile> {
  return request<UserProfile>("/me/profile", { token });
}

export function fetchMyPosts(token: string): Promise<PostSummary[]> {
  return request<PostSummary[]>("/me/posts", { token });
}

export function adminLogin(payload: { username: string; password: string }): Promise<AuthResponse> {
  return request<AuthResponse>("/admin/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchAdminDashboard(token: string): Promise<AdminDashboard> {
  return request<AdminDashboard>("/admin/dashboard", { token });
}

export function fetchAdminVideos(token: string): Promise<DemoVideo[]> {
  return request<DemoVideo[]>("/admin/videos", { token });
}

export function createAdminVideo(
  token: string,
  payload: Omit<DemoVideo, "id" | "updatedAt">,
): Promise<DemoVideo> {
  return request<DemoVideo>("/admin/videos", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export function updateAdminVideo(
  token: string,
  id: number,
  payload: Omit<DemoVideo, "id" | "updatedAt">,
): Promise<DemoVideo> {
  return request<DemoVideo>(`/admin/videos/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
    token,
  });
}

export function deleteAdminVideo(token: string, id: number): Promise<void> {
  return request<void>(`/admin/videos/${id}`, {
    method: "DELETE",
    token,
  });
}

export function setFeaturedVideo(token: string, id: number): Promise<void> {
  return request<void>(`/admin/videos/${id}/feature`, {
    method: "PUT",
    token,
  });
}

export function fetchAdminPosts(token: string, status?: string): Promise<AdminPost[]> {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : "";
  return request<AdminPost[]>(`/admin/posts${suffix}`, { token });
}

export function fetchAdminComments(token: string, status?: string): Promise<AdminComment[]> {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : "";
  return request<AdminComment[]>(`/admin/comments${suffix}`, { token });
}

export function reviewAdminPost(
  token: string,
  id: number,
  payload: { status: string },
): Promise<void> {
  return request<void>(`/admin/posts/${id}/status`, {
    method: "PUT",
    body: JSON.stringify(payload),
    token,
  });
}

export function pinAdminPost(token: string, id: number): Promise<void> {
  return request<void>(`/admin/posts/${id}/pin`, {
    method: "PUT",
    token,
  });
}

export function deleteAdminComment(token: string, id: number): Promise<void> {
  return request<void>(`/admin/comments/${id}`, {
    method: "DELETE",
    token,
  });
}

export function fetchAdminSettings(token: string): Promise<SiteSetting[]> {
  return request<SiteSetting[]>("/admin/settings", { token });
}

export function updateAdminSettings(
  token: string,
  payload: { settingKey: string; settingValue: string }[],
): Promise<SiteSetting[]> {
  return request<SiteSetting[]>("/admin/settings", {
    method: "PUT",
    body: JSON.stringify(payload),
    token,
  });
}
