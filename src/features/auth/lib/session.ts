const TOKEN_KEY = "token";
const USER_KEY = "user";

export function saveSession(
	token?: string,
	user?: Record<string, unknown>,
): void {
	if (typeof window === "undefined") return;

	if (token) {
		window.localStorage.setItem(TOKEN_KEY, token);
		document.cookie = `token=${encodeURIComponent(token)}; path=/; max-age=86400`;
	}

	if (user) {
		window.localStorage.setItem(USER_KEY, JSON.stringify(user));
	}
}
