const board = [
  { name: 'Rtr. Sajwal Chaulagain', role: 'President', image: 'sajwal-chaulagain', email: 'de.sajwal@gmail.com', phone: '9843128207', instagram: 'https://www.instagram.com/de.sajan/' },
  { name: 'Rtr. Bhupendra Pratap Singh', role: 'Immediate Past President', image: 'bhupendra-pratap-singh', email: 'bhupendrapratapsingh767@gmail.com', phone: '9863900917', instagram: 'https://www.instagram.com/rtrbhupendrapratapsingh/' },
  { name: 'Rtr. Sagar Khanal', role: 'Vice President / The Rotary Foundation Chair', image: 'sagar-khanal', email: 'sagarkhanal0308@gmail.com', phone: '9766276907', instagram: 'https://www.instagram.com/sagarkhanal02/' },
  { name: 'Rtr. Prishma Dahal', role: 'Secretary', image: 'prishma-dahal', email: 'prishmadahal42@gmail.com', phone: '9762883484', instagram: 'https://www.instagram.com/prishma_dahal/' },
  { name: 'Rtr. Aahana Shah', role: 'Joint Secretary', image: 'aahana-shah', email: 'aahanashah08@gmail.com', phone: '9705312494', instagram: 'https://www.instagram.com/___aahana09/' },
  { name: 'Rtr. Ayusha Panta', role: 'Treasurer', image: 'ayusha-panta', email: 'aayushapant@gmail.com', phone: '9861288185', instagram: 'https://www.instagram.com/ayusshahaha/' },
  { name: 'Rtr. Bipashna Shah', role: 'Professional Development Chair', image: 'bipashna-shah', email: 'bipashanashah0@gmail.com', phone: '9806373559', instagram: 'https://www.instagram.com/bipashana_shah/' },
  { name: 'Rtr. Anjani Guragain', role: 'Public Image Chair', image: 'anjani-guragain', email: 'guragainanjani01@gmail.com', phone: '9828110515', instagram: 'https://www.instagram.com/____anjaniiiii/' },
  { name: 'Rtr. Priyank Buddha', role: 'International Avenue Chair', image: 'priyank-buddha', email: 'priyankjungchhetri@gmail.com', phone: '9865948936', instagram: 'https://www.instagram.com/pr_yan.k/' },
  { name: 'Rtr. Sauryash Rana', role: 'Club Administration Chair', image: 'sauryash-rana', email: 'ranasauryash.prs@gmail.com', phone: '9848995065', instagram: 'https://www.instagram.com/sauryashrana/' },
  { name: 'Rtr. Sital Kumari Pandit', role: 'Club Administration Officer', image: 'sital-pandit', email: 'sitalpandit08@gmail.com', phone: '9764208977', instagram: 'https://www.instagram.com/_sitalpandit/' },
  { name: 'Rtr. Marmen Dolma Lama', role: 'Interact Coordinator / Young Leader Contact', image: 'marmen-dolma-lama', email: 'lamadmarmen@gmail.com', phone: '9761662060', instagram: 'https://www.instagram.com/marmend0lma/' },
  { name: 'Rtr. Pranab Yadav', role: 'Fellowship Chair', image: 'pranab-yadav', email: 'itspranav340@gmail.com', phone: '9800898443', instagram: 'https://www.instagram.com/u.pranab__7_/' },
  { name: 'Rtr. Shreya Gupta', role: 'Sergeant at Arms', image: 'shreya-gupta', email: 'gshreyagupta0231@gmail.com', phone: '9806869106', instagram: 'https://www.instagram.com/itshreyaa3/' }
];

// Regular club members from the supplied website details. Add photos or edit contacts here.
const members = [
  { name: 'Rtr. Katrin Fung Limbu', role: 'Member', image: '', email: 'fungkatyibo@gmail.com', phone: '9705151886', instagram: '' },
  { name: 'Rtr. Rajat Bhatta', role: 'Member', image: '', email: 'bhattarajat10@gmail.com', phone: '9863243798', instagram: 'https://www.instagram.com/_rajat_bhatta_/' },
  { name: 'Rtr. Mahesh Subedi', role: 'Member', image: '', email: 'maheshsubedi2019@gmail.com', phone: '9762410147', instagram: 'https://www.instagram.com/i_am_lefty147/' },
  { name: 'Rtr. Aayush Manandhar', role: 'Member', image: '', email: 'ayushmanandhar94@gmail.com', phone: '9861611485', instagram: 'https://www.instagram.com/lolxdyesusername24/' },
  { name: 'Rtr. Nishant Timalsina', role: 'Member', image: '', email: '', phone: '', instagram: 'https://www.instagram.com/nishaant.3717/' },
  { name: 'Rtr. Sikshya Paudel', role: 'Member', image: '', email: 'sikshyapaudel58@gmail.com', phone: '9766814888', instagram: 'https://www.instagram.com/shya.inshade/' },
  { name: 'Rtr. Pralon Basnet', role: 'Member', image: '', email: '', phone: '', instagram: 'https://www.instagram.com/pralon.basnet/' },
  { name: 'Rtr. Aadesh Raj Panthee', role: 'Member', image: '', email: 'aadeshrajpanthee@gmail.com', phone: '9766796632', instagram: 'https://www.instagram.com/aaadeshh.p/' }
];

const memberIcons = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.8v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.2 4.2 2 2 0 0 1 4.2 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.3 9.9a16 16 0 0 0 6.8 6.8l1.7-1.7a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></svg>'
};

function gmailComposeUrl(to, subject, body = '') {
  const params = [['view', 'cm'], ['fs', '1'], ['to', to], ['su', subject], ['body', body]];
  return `https://mail.google.com/mail/?${params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')}`;
}

function memberLink(member, kind) {
  const value = (member[kind] || '').trim();
  if (kind === 'email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return gmailComposeUrl(value, `Message for ${member.name}`);
  }
  if (kind === 'phone') {
    const number = value.replace(/[\s().-]/g, '');
    if (/^\+?\d{7,15}$/.test(number)) return `tel:${number}`;
  }
  if (kind === 'instagram') {
    const linkMatch = value.match(/^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]+)\/?(?:\?.*)?$/i);
    const handle = linkMatch ? linkMatch[1] : value.replace(/^@/, '');
    if (/^[A-Za-z0-9._]+$/.test(handle)) return `https://www.instagram.com/${handle}/`;
  }
  return null;
}

function createMemberAction(member, kind) {
  const url = memberLink(member, kind);
  const action = document.createElement(url ? 'a' : 'span');
  action.className = `member-action${url ? '' : ' unavailable'}`;
  action.innerHTML = memberIcons[kind];
  action.setAttribute('aria-label', url ? `${kind} for ${member.name}` : `${kind} for ${member.name} coming soon`);
  action.title = url ? `${kind} ${member.name}` : `${kind} coming soon`;
  if (url) {
    action.href = url;
    if (kind !== 'phone') {
      action.target = '_blank';
      action.rel = 'noopener noreferrer';
    }
  }
  return action;
}

function createContactDetail(member, kind, label) {
  const row = document.createElement('div');
  row.className = `member-detail member-detail-${kind}`;
  const heading = document.createElement('span');
  heading.textContent = label;
  const url = memberLink(member, kind);
  const value = document.createElement(url ? 'a' : 'span');
  const raw = (member[kind] || '').trim();
  value.textContent = url
    ? (kind === 'instagram' ? '@' + url.split('/').filter(Boolean).pop() : raw)
    : (kind === 'email' ? 'contactgmail@gmail.com' : kind === 'phone' ? '970******' : 'To be added');
  if (url) {
    value.href = url;
    if (kind !== 'phone') {
      value.target = '_blank';
      value.rel = 'noopener noreferrer';
    }
  } else {
    value.className = 'detail-pending';
  }
  row.append(heading, value);
  return row;
}

function createPersonCard(member) {
  const card = document.createElement('article');
  card.className = 'board-card';
  const photo = document.createElement('div');
  photo.className = 'board-photo';
  if (member.image) {
    const image = document.createElement('img');
    image.src = 'images/bod/' + member.image + '.jpg';
    image.alt = member.name;
    image.loading = 'lazy';
    image.width = 600;
    image.height = 750;
    photo.append(image);
  } else {
    photo.classList.add('photo-placeholder');
    const placeholder = document.createElement('img');
    placeholder.src = 'images/bod/photo-placeholder.svg';
    placeholder.alt = '';
    photo.append(placeholder);
    const initials = document.createElement('span');
    initials.textContent = member.name.replace(/^Rtr\.\s*/, '').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    initials.setAttribute('aria-hidden', 'true');
    photo.append(initials);
  }
  const info = document.createElement('div');
  info.className = 'board-info';
  const name = document.createElement('h3');
  name.textContent = member.name;
  const role = document.createElement('p');
  role.textContent = member.role || 'Member';
  const details = document.createElement('div');
  details.className = 'member-details';
  details.append(
    createContactDetail(member, 'phone', 'Phone'),
    createContactDetail(member, 'email', 'Email'),
    createContactDetail(member, 'instagram', 'Instagram')
  );
  const actions = document.createElement('div');
  actions.className = 'member-actions';
  actions.setAttribute('aria-label', 'Contact options for ' + member.name);
  for (const kind of ['email', 'phone', 'instagram']) actions.append(createMemberAction(member, kind));
  info.append(name, role, details, actions);
  card.append(photo, info);
  return card;
}

const boardGrid = document.querySelector('#board-grid');
if (boardGrid) board.forEach(person => boardGrid.append(createPersonCard(person)));

const membersGrid = document.querySelector('#members-grid');
if (membersGrid && members.length) {
  membersGrid.hidden = false;
  document.querySelector('#members-empty')?.remove();
  members.forEach(person => membersGrid.append(createPersonCard(person)));
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}
if (menuButton && mobileMenu) {
  const closeMenu = () => {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  };
  menuButton.addEventListener('click', () => {
    const shouldOpen = mobileMenu.hidden;
    mobileMenu.hidden = !shouldOpen;
    menuButton.setAttribute('aria-expanded', String(shouldOpen));
    menuButton.setAttribute('aria-label', shouldOpen ? 'Close menu' : 'Open menu');
  });
  mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const focusAreas = [
  'Water and Sanitation',
  'Economic and Community Development',
  'Maternal and Child Health',
  'Supporting the Environment',
  'Basic Education and Literacy',
  'Disease Prevention and Treatment',
  'Peace and Conflict Prevention / Resolution'
];
const focusColors = ['#c51b63', '#e9a634', '#387cbd', '#69a34a', '#168f87', '#7669b7', '#173f68'];
const focusCarousel = document.querySelector('#focus-carousel');
if (focusCarousel) {
  const number = document.querySelector('#focus-number');
  const title = document.querySelector('#focus-title');
  const progress = document.querySelector('#focus-progress');
  const markers = document.querySelectorAll('.hero-logo-orbit .orbit-dot');
  const scene = focusCarousel.closest('.hero-scene');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let transition;
  let timer;
  const show = () => {
    const label = String(current + 1).padStart(2, '0');
    number.textContent = label;
    title.textContent = focusAreas[current];
    progress.textContent = `${label} / 07`;
    focusCarousel.style.setProperty('--focus-color', focusColors[current]);
    markers.forEach((marker, index) => {
      const active = index === current;
      marker.classList.toggle('is-active', active);
      marker.setAttribute('aria-pressed', String(active));
    });
    focusCarousel.classList.remove('is-switching');
  };
  const select = index => {
    current = index;
    window.clearTimeout(transition);
    if (reducedMotion) { show(); return; }
    focusCarousel.classList.add('is-switching');
    transition = window.setTimeout(show, 220);
  };
  const move = step => select((current + step + focusAreas.length) % focusAreas.length);
  const pause = () => window.clearInterval(timer);
  const play = () => {
    pause();
    if (!reducedMotion && !document.hidden) timer = window.setInterval(() => move(1), 4200);
  };
  document.querySelector('#focus-prev')?.addEventListener('click', () => move(-1));
  document.querySelector('#focus-next')?.addEventListener('click', () => move(1));
  markers.forEach((marker, index) => marker.addEventListener('click', () => select(index)));
  scene.addEventListener('mouseenter', pause);
  scene.addEventListener('mouseleave', play);
  scene.addEventListener('focusin', pause);
  scene.addEventListener('focusout', event => { if (!scene.contains(event.relatedTarget)) play(); });
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  play();
}

const joinGmail = document.querySelector('#join-gmail');
if (joinGmail) {
  joinGmail.href = gmailComposeUrl(
    'rac.matribhumi@gmail.com',
    'Interested in joining RACMB',
    'Hello RACMB team,\n\nI am interested in joining the Rotaract Club of Matribhumi Baluwatar. Please share the membership details and upcoming opportunities.\n\nMy name: \nMy phone number: \n\nThank you.'
  );
}

let revealObserver;
const instagramEventGrid = document.querySelector('#instagram-event-grid');
if (instagramEventGrid) {
  const archive = Array.isArray(window.RACMB_EVENTS_2026) ? window.RACMB_EVENTS_2026 : [];
  const newestArchivedPost = Math.max(...archive.map(event => Date.parse(event.postedAt)).filter(Number.isFinite), Date.parse('2026-07-01T00:00:00+05:45') - 1);
  let live = [];
  let category = 'All';
  let query = '';
  let visibleCount = 9;
  const status = document.querySelector('#archive-status');
  const more = document.querySelector('#archive-more');
  const filters = document.querySelectorAll('.archive-filter');
  const search = document.querySelector('#event-search');

  function renderArchive() {
    const all = [...live, ...archive];
    const matched = all.filter(event => {
      const inCategory = category === 'All' || event.category === category;
      const inSearch = !query || `${event.title} ${event.summary || event.description || ''}`.toLocaleLowerCase().includes(query);
      return inCategory && inSearch;
    });
    const showing = matched.slice(0, visibleCount);
    instagramEventGrid.replaceChildren(...showing.map(createInstagramEventCard));
    if (!matched.length) {
      const empty = document.createElement('p');
      empty.className = 'event-empty';
      empty.textContent = 'No events match that search. Try another word or category.';
      instagramEventGrid.append(empty);
    }
    status.textContent = `Showing ${showing.length} of ${matched.length} ${matched.length === 1 ? 'event' : 'events'}`;
    more.hidden = showing.length >= matched.length;
    observeReveals(instagramEventGrid);
  }

  filters.forEach(filter => filter.addEventListener('click', () => {
    category = filter.dataset.category;
    visibleCount = 9;
    filters.forEach(button => {
      const active = button === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderArchive();
  }));
  search?.addEventListener('input', () => {
    query = search.value.trim().toLocaleLowerCase();
    visibleCount = 9;
    renderArchive();
  });
  more?.addEventListener('click', () => {
    visibleCount += 9;
    renderArchive();
  });
  renderArchive();

  // The 2026 archive is local and permanent. Later posts can appear automatically
  // when a Vercel token is configured; older API results never replace the archive.
  if (location.protocol !== 'file:') {
    fetch('/api/events', { headers: { Accept: 'application/json' } })
      .then(response => response.ok ? response.json() : null)
      .then(payload => {
        if (!Array.isArray(payload?.events)) return;
        live = payload.events.filter(event => event.postedAt && Date.parse(event.postedAt) > newestArchivedPost);
        renderArchive();
      })
      .catch(() => {});
  }
}

function createInstagramEventCard(event) {
  const card = document.createElement('article');
  card.className = 'event-card reveal-item';
  let visual;
  const image = typeof event.image === 'string' ? event.image : '';
  if (/^(?:images\/events\/2026\/|https:\/\/)/.test(image)) {
    visual = document.createElement('img');
    visual.className = 'event-photo';
    visual.src = image;
    visual.alt = `Club post for ${event.title || 'event'}`;
    visual.loading = 'lazy';
    if (image.startsWith('https://')) visual.referrerPolicy = 'no-referrer';
    visual.addEventListener('error', () => visual.replaceWith(createEventPlaceholder()));
  } else {
    visual = createEventPlaceholder();
  }
  const body = document.createElement('div');
  body.className = 'event-body';
  const category = document.createElement('span');
  category.className = 'event-category';
  const date = event.postedAt ? new Date(event.postedAt) : null;
  const shared = date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'Asia/Kathmandu' }).format(date)
    : '';
  category.textContent = `${event.category || 'Club event'}${shared ? ' · Shared ' + shared : ''}`;
  const title = document.createElement('h3');
  title.textContent = event.title || 'Club event';
  const description = document.createElement('p');
  description.textContent = event.summary || event.description || 'See the club post for details.';
  const link = document.createElement('a');
  link.className = 'text-link';
  const permalink = typeof event.permalink === 'string' ? event.permalink : '';
  link.href = /^https:\/\/(?:www\.)?instagram\.com\//i.test(permalink)
    ? permalink : 'https://www.instagram.com/rac.matribhumibaluwatar/';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'View club post ↗';
  body.append(category, title, description, link);
  card.append(visual, body);
  return card;
}

function observeReveals(scope = document) {
  const items = scope.querySelectorAll('.reveal-item:not(.reveal-ready)');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  revealObserver ||= new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .08, rootMargin: '0px 0px 30px 0px' });
  items.forEach((item, index) => {
    item.classList.add('reveal-ready');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 60}ms`);
    revealObserver.observe(item);
  });
}
document.querySelectorAll('.section-heading, .about-content, .theme-layout, .work-card, .people-preview-copy, .family-card, .join-copy, .contact-copy, .moment-card, .board-card, .page-hero .container').forEach(item => item.classList.add('reveal-item'));
observeReveals();

function createEventPlaceholder() {
  const visual = document.createElement('div');
  visual.className = 'event-visual event-visual-service';
  const mark = document.createElement('span');
  mark.className = 'event-visual-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = '↗';
  const message = document.createElement('span');
  message.textContent = 'See photo on Instagram';
  visual.append(mark, message);
  return visual;
}
