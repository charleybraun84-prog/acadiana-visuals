interface R2ObjectBodyLike {
  body: ReadableStream | null;
  httpEtag: string;
  httpMetadata?: {
    contentType?: string;
    cacheControl?: string;
  };
  writeHttpMetadata(headers: Headers): void;
}

interface R2BucketLike {
  get(key: string): Promise<R2ObjectBodyLike | null>;
}

interface FetcherLike {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: FetcherLike;
  MEDIA: R2BucketLike;
}

const RESPONSIVE_WIDTHS = [480, 960, 1600, 2400] as const;

function snapWidth(rawWidth: string | null): number | null {
  if (!rawWidth) return null;
  const parsed = Number.parseInt(rawWidth, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  for (const bp of RESPONSIVE_WIDTHS) {
    if (parsed <= bp) return bp;
  }
  return RESPONSIVE_WIDTHS[RESPONSIVE_WIDTHS.length - 1];
}

function splitExtension(key: string): { base: string; ext: string } {
  const dot = key.lastIndexOf('.');
  if (dot <= 0) return { base: key, ext: '' };
  return { base: key.slice(0, dot), ext: key.slice(dot) };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/media/')) {
      const key = decodeURIComponent(url.pathname.slice('/media/'.length));
      if (!key) {
        return new Response('Not found', { status: 404 });
      }

      const width = snapWidth(url.searchParams.get('w'));
      const accept = request.headers.get('accept') ?? '';
      const wantsWebp =
        url.searchParams.get('fmt') === 'webp' || accept.includes('image/webp');

      let object: R2ObjectBodyLike | null = null;
      let resolvedContentType: string | null = null;

      if (width) {
        const { base, ext } = splitExtension(key);
        if (wantsWebp) {
          object = await env.MEDIA.get(`${base}__w${width}.webp`);
          if (object) resolvedContentType = 'image/webp';
        }
        if (!object && ext) {
          object = await env.MEDIA.get(`${base}__w${width}${ext}`);
        }
      }

      if (!object) {
        object = await env.MEDIA.get(key);
      }

      if (!object) {
        return new Response('Media object not found', { status: 404 });
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      if (resolvedContentType) {
        headers.set('content-type', resolvedContentType);
      } else if (!headers.has('content-type')) {
        headers.set('content-type', 'application/octet-stream');
      }
      headers.set('etag', object.httpEtag);
      headers.set('vary', 'Accept');
      headers.set('cache-control', 'public, max-age=31536000, immutable');

      return new Response(object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  },
};
