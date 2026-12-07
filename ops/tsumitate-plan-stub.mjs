// Safe stopping state for the dedicated, previously created tsumitate-plan Worker.
// Keep the same response contract for the preflight probe and emergency rollback.
export default {
  fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
      });
    }
    return new Response('TSUMITATE_PLAN_HOLD\n', {
      status: 404,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
        'cache-control': 'no-store',
      },
    });
  },
};
