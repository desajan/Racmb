const { selectEvents } = require('../lib/instagram-events');

const graphVersion = 'v27.0';
const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';

function graphUrl(mode, userId) {
  const base = mode === 'instagram'
    ? `https://graph.instagram.com/${graphVersion}/me/media`
    : `https://graph.facebook.com/${graphVersion}/${encodeURIComponent(userId)}/media`;
  const url = new URL(base);
  url.searchParams.set('fields', fields);
  url.searchParams.set('limit', '100');
  return url.href;
}

async function loadMedia(mode, userId, token) {
  const posts = [];
  let next = graphUrl(mode, userId);
  const allowedHost = mode === 'instagram' ? 'graph.instagram.com' : 'graph.facebook.com';
  for (let page = 0; next && page < 3; page++) {
    const url = new URL(next);
    if (url.protocol !== 'https:' || url.hostname !== allowedHost) throw new Error('Invalid Instagram pagination URL');
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(9000)
    });
    if (!response.ok) throw new Error(`Meta API returned ${response.status}`);
    const body = await response.json();
    if (!Array.isArray(body.data)) throw new Error('Meta API returned invalid media data');
    posts.push(...body.data);
    next = body.paging && typeof body.paging.next === 'string' ? body.paging.next : null;
  }
  return posts;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const mode = process.env.INSTAGRAM_API_MODE === 'instagram' ? 'instagram' : 'facebook';
  const userId = process.env.INSTAGRAM_USER_ID || '17841477412924541';
  if (!token || (mode === 'facebook' && !userId)) {
    return res.status(503).json({ error: 'Instagram feed is not configured' });
  }
  try {
    const posts = await loadMedia(mode, userId, token);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600');
    return res.status(200).json({ events: selectEvents(posts) });
  } catch {
    return res.status(502).json({ error: 'Instagram feed is temporarily unavailable' });
  }
};
