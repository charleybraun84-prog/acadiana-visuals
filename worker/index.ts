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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/media/')) {
      const key = decodeURIComponent(url.pathname.slice('/media/'.length));
      if (!key) {
        return new Response('Not found', { status: 404 });
      }

      const object = await env.MEDIA.get(key);
      if (!object) {
        return new Response('Media object not found', { status: 404 });
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      if (!headers.has('content-type')) {
        headers.set('content-type', 'application/octet-stream');
      }
      headers.set('etag', object.httpEtag);
      headers.set('cache-control', 'public, max-age=31536000, immutable');

      return new Response(object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  },
};
