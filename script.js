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
  { name: 'Rtr. Sauryash Rana', role: 'Club Administration Chair', imagePath: 'images/bod/sauryash-rana.jfif', email: 'ranasauryash.prs@gmail.com', phone: '9848995065', instagram: 'https://www.instagram.com/sauryashrana/' },
  { name: 'Rtr. Sital Kumari Pandit', role: 'Club Administration Officer', image: 'sital-pandit', email: 'sitalpandit08@gmail.com', phone: '9764208977', instagram: 'https://www.instagram.com/_sitalpandit/' },
  { name: 'Rtr. Marmen Dolma Lama', role: 'Interact Coordinator / Young Leader Contact', image: 'marmen-dolma-lama', email: 'lamadmarmen@gmail.com', phone: '9761662060', instagram: 'https://www.instagram.com/marmend0lma/' },
  { name: 'Rtr. Pranab Yadav', role: 'Fellowship Chair', image: 'pranab-yadav', email: 'itspranav340@gmail.com', phone: '9800898443', instagram: 'https://www.instagram.com/u.pranab__7_/' },
  { name: 'Rtr. Shreya Gupta', role: 'Sergeant at Arms', image: 'shreya-gupta', email: 'gshreyagupta0231@gmail.com', phone: '9806869106', instagram: 'https://www.instagram.com/itshreyaa3/' }
];

// Regular club members from the supplied website details. Add photos or edit contacts here.
const members = [
  { name: 'Rtr. Katrin Fung Limbu', role: 'Member', imagePath: 'images/members/katrin.jpg', email: 'fungkatyibo@gmail.com', phone: '9705151886', instagram: 'https://www.instagram.com/katrin_fung/' },
  { name: 'Rtr. Rajat Bhatta', role: 'Member', imagePath: 'images/members/rajatbhatta.jpg', email: 'bhattarajat10@gmail.com', phone: '9863243798', instagram: 'https://www.instagram.com/_rajat_bhatta_/' },
  { name: 'Rtr. Mahesh Subedi', role: 'Member', imagePath: 'images/members/mahesh.jpeg', email: 'maheshsubedi2019@gmail.com', phone: '9762410147', instagram: 'https://www.instagram.com/i_am_lefty147/' },
  { name: 'Rtr. Aayush Manandhar', role: 'Member', imagePath: 'images/members/ayushmanadhar.jpg', email: 'ayushmanandhar94@gmail.com', phone: '9861611485', instagram: 'https://www.instagram.com/lolxdyesusername24/' },
  { name: 'Rtr. Nishant Timalsina', role: 'Member', imagePath: 'images/members/nishant.jfif', photoClass: 'portrait-nishant', email: 'nishanttimilsena07@gmail.com', phone: '9763443717', instagram: 'https://www.instagram.com/nishaant.3717/' },
  { name: 'Rtr. Sikshya Paudel', role: 'Member', imagePath: 'images/members/shikshya.jpeg', email: 'sikshyapaudel58@gmail.com', phone: '9766814888', instagram: 'https://www.instagram.com/shya.inshade/' },
  { name: 'Rtr. Pralon Basnet', role: 'Member', imagePath: 'images/members/pralon.jpg', photoClass: 'portrait-pralon', email: 'pralonbasnet05@gmail.com', phone: '9842474528', instagram: 'https://www.instagram.com/pralon.basnet/' },
  { name: 'Rtr. Aadesh Raj Panthee', role: 'Member', imagePath: 'images/members/Aadesh Raj Panthee.jpg', email: 'aadeshrajpanthee@gmail.com', phone: '9766796632', instagram: 'https://www.instagram.com/aaadeshh.p/' },
  { name: 'Rtr. Ichchha Khanal', role: 'Member', imagePath: 'images/members/ichhya khanal.jpg', email: 'ichchhakhanal173@gmail.com', phone: '9767609469', instagram: 'https://www.instagram.com/ichchhya_________/' }
];

// Leaders in the Matribhumi Baluwatar family. Add the remaining contacts here.
const familyClubs = [
  {
    name: 'Rotary Club of Matribhumi Baluwatar', type: 'Sponsoring club', parent: true,
    leaders: [
      { name: 'Rtn. CA. Rabin Dhakal', role: 'President', imagePath: 'images/Family/rabindhakal.jpg', phone: '9851232718', email: 'rabindhakalassociates@gmail.com' },
      { name: 'Rtn. Nirajan Dhungana', role: 'Secretary', imagePath: 'images/Family/nirajandhungana.jpeg', phone: '9851061115', email: 'dhungananimesh7@gmail.com' }
    ]
  },
  {
    name: 'Rotaract Club of Matribhumi Baluwatar', type: 'Our club', home: true,
    leaders: [
      { name: 'Rtr. Sajwal Chaulagain', role: 'President', imagePath: 'images/bod/sajwal-chaulagain.jpg', phone: '9843128207', email: 'de.sajwal@gmail.com' },
      { name: 'Rtr. Prishma Dahal', role: 'Secretary', imagePath: 'images/bod/prishma-dahal.jpg', phone: '9762883484', email: 'prishmadahal42@gmail.com' }
    ]
  },
  {
    name: 'Rotaract Club of Matribhumi Baluwatar IOM', type: 'Sister club',
    leaders: [
      { name: 'Rtr. Pankaj Rimal', role: 'President', imagePath: 'images/Family/pankajrimal.jpeg', phone: '986-4699086', email: 'rimalpankaj2022@gmail.com' },
      { name: 'Rtr. Anusha Sapkota', role: 'Secretary', imagePath: 'images/Family/anushasapkota.jfif', phone: '984-5078285', email: 'anushasapkota3@gmail.com' }
    ]
  },
  {
    name: 'Interact Club of Matribhumi Baluwatar', type: 'Interact club',
    leaders: [
      { name: 'Itr. Roshani Kumari Mahato', role: 'President', imagePath: 'images/Family/roshanikumari.jpg', phone: '986-3555211', email: 'mahatorkm21@gmail.com' },
      { name: 'Itr. Khusi Soni', role: 'Secretary', imagePath: 'images/Family/khusisoni.jpg', phone: '+977 970-8102941', email: 'Khushisoni.np2208@gmail.com' }
    ]
  },
  {
    name: 'Interact Club of Golden Gate International College', type: 'Interact club',
    leaders: [
      { name: 'Itr. Bivan Chaulagain', role: 'President', imagePath: 'images/Family/bivancaulagain.jpg', phone: '984-9090054', email: 'chaulagainbivan@gmail.com' },
      { name: 'Itr. Pratik Gupta', role: 'Secretary', imagePath: 'images/Family/pratikgupta.jpg', phone: '981-6445987', email: 'guptapratik087@gmail.com' }
    ]
  }
];

const memberIcons = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.8v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.2 4.2 2 2 0 0 1 4.2 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.3 9.9a16 16 0 0 0 6.8 6.8l1.7-1.7a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></svg>'
};

function gmailComposeUrl(to) {
  const params = [['view', 'cm'], ['fs', '1'], ['to', to]];
  return `https://mail.google.com/mail/?${params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')}`;
}

function memberLink(member, kind) {
  const value = (member[kind] || '').trim();
  if (kind === 'email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return gmailComposeUrl(value);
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

function createPersonCard(member, { showInstagram = true, headingTag = 'h3' } = {}) {
  const card = document.createElement('article');
  card.className = 'board-card';
  const photo = document.createElement('div');
  photo.className = 'board-photo';
  if (member.image || member.imagePath) {
    const image = document.createElement('img');
    image.src = member.imagePath || 'images/bod/' + member.image + '.jpg';
    if (member.photoClass) image.classList.add(member.photoClass);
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
    initials.textContent = member.name.replace(/^(Rtr|Rtn|Itr)\.\s*/, '').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    initials.setAttribute('aria-hidden', 'true');
    photo.append(initials);
  }
  const info = document.createElement('div');
  info.className = 'board-info';
  const name = document.createElement(headingTag);
  name.textContent = member.name;
  const role = document.createElement('p');
  role.textContent = member.role || 'Member';
  const details = document.createElement('div');
  details.className = 'member-details';
  details.append(createContactDetail(member, 'phone', 'Phone'), createContactDetail(member, 'email', 'Email'));
  if (showInstagram) details.append(createContactDetail(member, 'instagram', 'Instagram'));
  const actions = document.createElement('div');
  actions.className = 'member-actions';
  actions.setAttribute('aria-label', 'Contact options for ' + member.name);
  for (const kind of (showInstagram ? ['email', 'phone', 'instagram'] : ['email', 'phone'])) actions.append(createMemberAction(member, kind));
  info.append(name, role, details, actions);
  card.append(photo, info);
  return card;
}

function createFamilyClub(club) {
  const card = document.createElement('article');
  card.className = `family-card${club.parent ? ' family-parent' : ''}${club.home ? ' family-home' : ''}`;
  const heading = document.createElement('div');
  heading.className = 'family-club-heading';
  const type = document.createElement('span');
  type.className = 'family-type';
  type.textContent = club.type;
  const name = document.createElement('h3');
  name.textContent = club.name;
  heading.append(type, name);
  const leaders = document.createElement('div');
  leaders.className = 'family-leaders';
  club.leaders.forEach(person => {
    const personCard = createPersonCard(person, { showInstagram: false, headingTag: 'h4' });
    personCard.classList.add('family-person-card');
    leaders.append(personCard);
  });
  card.append(heading, leaders);
  return card;
}

const familyParent = document.querySelector('#family-parent');
const familyGrid = document.querySelector('#family-grid');
if (familyParent && familyGrid) {
  familyParent.append(createFamilyClub(familyClubs[0]));
  familyClubs.slice(1).forEach(club => familyGrid.append(createFamilyClub(club)));
}

document.querySelectorAll('.message-card').forEach(card => {
  const summary = card.querySelector('summary');
  const content = card.querySelector('.message-body');
  if (!summary || !content || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'message-dialog';
  dialog.setAttribute('aria-label', summary.querySelector('strong')?.textContent + ' message');
  const panel = document.createElement('div');
  panel.className = 'message-dialog-panel';
  const heading = document.createElement('div');
  heading.className = 'message-dialog-head';
  heading.append(summary.querySelector('img').cloneNode(true), summary.querySelector('.message-summary').cloneNode(true));
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'message-dialog-close';
  close.setAttribute('aria-label', 'Close message');
  close.textContent = '×';
  close.addEventListener('click', () => dialog.close());
  heading.append(close);
  panel.append(heading, content.cloneNode(true));
  dialog.append(panel);
  document.body.append(dialog);
  summary.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
    close.focus();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => summary.focus({ preventScroll: true }));
});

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

const homeRoutes = new Map([
  ['/about', ['about', 'About our Club']],
  ['/theme', ['theme', 'Our Theme']],
  ['/work', ['work', 'Our Work']],
  ['/people', ['people', 'Our People']],
  ['/sponsor', ['sponsor', 'Our Sponsoring Club']],
  ['/messages', ['messages', 'Messages from Our Leaders']],
  ['/family', ['family', 'Our Family']],
  ['/join', ['join', 'Join Us']],
  ['/contact', ['contact', 'Contact Us']]
]);
if (document.querySelector('#home')) {
  const homeTitle = document.title;
  const currentPath = () => location.pathname.replace(/\/+$/, '') || '/';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const showHomeRoute = (path, smooth = false) => {
    const route = homeRoutes.get(path);
    if (!route && path !== '/') return;
    const root = document.documentElement;
    if (!smooth) root.style.scrollBehavior = 'auto';
    const behavior = smooth && !reducedMotion.matches ? 'smooth' : 'auto';
    if (route) {
      document.getElementById(route[0])?.scrollIntoView({ behavior, block: 'start' });
      document.title = `${route[1]} | Rotaract Club of Matribhumi Baluwatar`;
    } else {
      window.scrollTo({ top: 0, behavior });
      document.title = homeTitle;
    }
    if (!smooth) requestAnimationFrame(() => { root.style.scrollBehavior = ''; });
  };

  const legacySection = location.hash.slice(1);
  const legacyPath = `/${legacySection}`;
  if (homeRoutes.has(legacyPath) && (currentPath() === '/' || currentPath() === '/index.html')) {
    history.replaceState(null, '', `${legacyPath}${location.search}`);
  }
  const initialPath = currentPath();
  if (homeRoutes.has(initialPath)) {
    requestAnimationFrame(() => showHomeRoute(initialPath));
    window.addEventListener('load', () => {
      if (currentPath() === initialPath) showHomeRoute(initialPath);
    }, { once: true });
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const destination = new URL(link.href);
    const path = destination.pathname.replace(/\/+$/, '') || '/';
    if (destination.origin !== location.origin || destination.search || destination.hash || (path !== '/' && !homeRoutes.has(path))) return;
    event.preventDefault();
    if (currentPath() !== path || location.hash) history.pushState(null, '', path);
    showHomeRoute(path, true);
  });
  window.addEventListener('popstate', () => showHomeRoute(currentPath()));
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const joinGmail = document.querySelector('#join-gmail');
if (joinGmail) {
  joinGmail.href = gmailComposeUrl('rac.matribhumi@gmail.com');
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
  }, { threshold: .01, rootMargin: '0px 0px 110px 0px' });
  items.forEach((item, index) => {
    item.classList.add('reveal-ready');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 45}ms`);
    revealObserver.observe(item);
  });
}
document.querySelectorAll('.section-heading, .about-content, .message-card, .theme-layout, .work-card, .people-preview-copy, .sponsor-copy, .sponsor-panel, .family-card, .join-copy, .contact-copy, .moment-card, #board-grid .board-card, #members-grid .board-card').forEach(item => item.classList.add('reveal-item'));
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
