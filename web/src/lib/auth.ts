const TOKEN_KEY = "campus_qa_token";
const ROLE_KEY = "campus_qa_role";
const NAME_KEY = "campus_qa_nickname";
const AUTH_CHANGE_EVENT = "campus-qa-auth-change";

function emitAuthChanged(): void {
  if (typeof window === "undefined") {
    return;
  }
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function saveAuth(token: string, role: string, nickname: string): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
  localStorage.setItem(NAME_KEY, nickname);
  emitAuthChanged();
}

export function clearAuth(): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
  localStorage.removeItem(NAME_KEY);
  emitAuthChanged();
}

export function getToken(): string {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem(TOKEN_KEY) ?? "";
}

export function getRole(): string {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem(ROLE_KEY) ?? "";
}

export function getNickname(): string {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem(NAME_KEY) ?? "";
}

export type AuthSnapshot = {
  token: string;
  role: string;
  nickname: string;
};

export function getAuthSnapshot(): AuthSnapshot {
  return {
    token: getToken(),
    role: getRole(),
    nickname: getNickname(),
  };
}

export function getAuthSnapshotKey(): string {
  const snapshot = getAuthSnapshot();
  return `${snapshot.token}||${snapshot.role}||${snapshot.nickname}`;
}

export function subscribeAuth(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  const handler = () => listener();
  window.addEventListener(AUTH_CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
