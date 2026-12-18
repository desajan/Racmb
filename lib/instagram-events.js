const birthdayPattern = /\b(?:birth\s*day|bday|b'day|born\s*day)\b/i;
const eventPattern = /\b(?:event|project|drive|campaign|competition|contest|workshop|training|webinar|assembly|installation|ceremony|camp|clean\s*up|cleanup|plantation|donation|fellowship|visit|session|seminar|orientation|celebration|outreach|initiative|collaboration|distribution|upcycling|fundraiser|fundraising|collection)\b/i;
const eventHashtagPattern = /#(?:RACMBEvent|RACMBEvents)\b/i;

function safeInstagramPostUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !['instagram.com', 'www.instagram.com'].includes(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function safeImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function eventTitle(caption) {
  const rules = [
    [/jeans?\s+collection\s+drive/i, 'Jeans Collection Drive'],
    [/chhath.*(?:photo|photography).*(?:competition|contest)|(?:photo|photography).*(?:competition|contest).*chhath/i, 'Chhath Photo Competition'],
    [/blood\s+donation/i, 'Blood Donation Drive'],
    [/club\s+assembly/i, 'Club Assembly'],
    [/tree\s+plantation/i, 'Tree Plantation'],
    [/clean\s*up\s+drive/i, 'Clean-up Drive']
  ];
  for (const [pattern, title] of rules) if (pattern.test(caption)) return title;
  const firstLine = caption.split(/\r?\n/).map(line => line.trim()).find(line => line && !line.startsWith('#')) || 'Club event';
  const clean = firstLine.replace(/^[^\p{L}\p{N}]+/u, '').replace(/\s+/g, ' ').trim();
  return clean.length > 70 ? `${clean.slice(0, 67).trimEnd()}…` : clean || 'Club event';
}

function toEvent(post) {
  if (!post || typeof post.caption !== 'string') return null;
  const caption = post.caption.trim();
  if (!caption || birthdayPattern.test(caption)) return null;
  if (!eventPattern.test(caption) && !eventHashtagPattern.test(caption)) return null;
  const permalink = safeInstagramPostUrl(post.permalink);
  if (!permalink) return null;
  const title = eventTitle(caption);
  const description = caption.replace(/#[A-Za-z0-9_]+/g, '').replace(/\s+/g, ' ').trim();
  const image = safeImageUrl(post.thumbnail_url || post.media_url);
  return {
    id: String(post.id || permalink),
    title,
    description: description.length > 280 ? `${description.slice(0, 277).trimEnd()}…` : description,
    postedAt: /^\d{4}-\d\d-\d\d/.test(post.timestamp || '') ? post.timestamp : null,
    image,
    permalink
  };
}

function eventKey(event) {
  return event.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function selectEvents(posts, limit = 12) {
  const seen = new Set();
  return posts
    .map(toEvent)
    .filter(Boolean)
    .sort((a, b) => (b.postedAt || '').localeCompare(a.postedAt || ''))
    .filter(event => {
      const key = eventKey(event);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

module.exports = { selectEvents, toEvent };
