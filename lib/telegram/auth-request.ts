export function extractInitDataFromRequest(request: Request): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("tma ")) {
    return authHeader.slice(4).trim();
  }

  const url = new URL(request.url);
  const queryInitData = url.searchParams.get("initData");
  if (queryInitData) {
    return queryInitData;
  }

  return null;
}
