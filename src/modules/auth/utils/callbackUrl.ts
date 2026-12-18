const FALLBACK_URL = "/";
const AUTH_ROUTES = ["/signin", "/register"];

export const CALLBACK_URL_PARAM = "callbackUrl";

export function getSafeCallbackUrl(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/")) return FALLBACK_URL;
  // Reject protocol-relative URLs, backslashes, and control characters.
  if (raw.startsWith("//") || raw.includes("\\") || /[\u0000-\u001f]/.test(raw)) {
    return FALLBACK_URL;
  }

  const path = raw.split(/[?#]/)[0];
  const isAuthRoute = AUTH_ROUTES.some(
    (route) => path === route || path.startsWith(`${route}/`)
  );
  return isAuthRoute ? FALLBACK_URL : raw;
}

// Browser-only: reads the callback URL from the current location (use in event handlers).
export function getCallbackUrlFromLocation(): string {
  return getSafeCallbackUrl(
    new URLSearchParams(window.location.search).get(CALLBACK_URL_PARAM)
  );
}
