export function resolvePublicOrigin(requestUrl: URL): string | null {
  const isPreviewHost = /(?:^|[.-])(?:preview|dev)(?:[.-]|$)/i.test(requestUrl.hostname);

  return requestUrl.protocol === "https:" && !isPreviewHost ? requestUrl.origin : null;
}