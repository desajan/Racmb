const BOD = [
  {name:"Rtr. Sajwal Chaulagain",      role:"President"},
  {name:"Rtr. Bhupendra Pratap Singh", role:"Immediate Past President"},
  {name:"Rtr. Sagar Khanal",           role:"Vice President / The Rotary Foundation Chair"},
  {name:"Rtr. Prishma Dahal",          role:"Secretary"},
  {name:"Rtr. Aahana Shah",            role:"Joint Secretary"},
  {name:"Rtr. Ayusha Panta",           role:"Treasurer"},
  {name:"Rtr. Bipashna Shah",          role:"Professional Development Chair"},
  {name:"Rtr. Anjani Guragain",        role:"Public Image Chair"},
  {name:"Rtr. Priyank Buddha",         role:"International Avenue Chair"},
  {name:"Rtr. Sauryash Rana",          role:"Club Administration Chair"},
  {name:"Rtr. Sital Pandit",           role:"Club Administration Officer"},
  {name:"Rtr. Marmen Dolma Lama",      role:"Interact Coordinator / Young Leader Contact"},
  {name:"Rtr. Pranab Yadav",           role:"Fellowship Chair"},
  {name:"Rtr. Shreya Gupta",           role:"Sergeant At Arms"}
];

function slugify(name){
  return name
    .replace(/^Rtr\.\s*/i, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const personIcon = `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="36" r="18"/><path d="M20 88c4-22 20-32 30-32s26 10 30 32z"/></svg>`;


const GALLERY = [
  { src: "images/gallery/1st Club Assembly.jpg", cat: "Meetings", caption: "1st Club Assembly" },
  { src: "images/gallery/family.jpg", cat: "Fellowship", caption: "Family Gathering" },
  { src: "images/gallery/IMG_2917.HEIC", cat: "Events", caption: "Club Event" },
  { src: "images/gallery/1st Club Assembly.jpg", cat: "Events", caption: "Leadership Session" },
  { src: "images/gallery/family.jpg", cat: "Community Service", caption: "Community Outreach" },
  { src: "images/gallery/IMG_2917.HEIC", cat: "Projects", caption: "Project Day" }
];


const bodGrid = document.getElementById('bodGrid');
BOD.forEach(member=>{
  const imgSrc = `images/bod/${slugify(member.name)}.png`;
  const card = document.createElement('div');
  card.className = 'bod-card reveal';
  card.innerHTML = `
    <div class="bod-photo"><img src="${imgSrc}" alt="${member.name}" loading="lazy"></div>
    <div class="bod-info">
      <b>${member.name}</b>
      <small>${member.role}</small>
    </div>`;
  const img = card.querySelector('.bod-photo img');
  img.addEventListener('error', ()=>{
    img.closest('.bod-photo').innerHTML = personIcon;
  });
  bodGrid.appendChild(card);
});

const MEMBERS = [
  'Member One',
  'Member Two',
  'Member Three',
  'Member Four',
  'Member Five',
  'Member Six',
  'Member Seven',
  'Member Eight'
];

const memberGrid = document.getElementById('memberGrid');
MEMBERS.forEach((memberName, index)=>{
  const card = document.createElement('div');
  const imgSrc = `images/members/${slugify(memberName)}.jpg`;
  card.className = 'member-card reveal';
  card.innerHTML = `
    <div class="member-photo"><img src="${imgSrc}" alt="${memberName}" loading="lazy"></div>
    <div class="member-info">
      <b>${memberName}</b>
      <small>Member</small>
    </div>`;

  const img = card.querySelector('.member-photo img');
  img.addEventListener('error', ()=>{
    img.closest('.member-photo').innerHTML = personIcon;
  });

  memberGrid.appendChild(card);
});


const galleryGrid = document.getElementById('galleryGrid');
let currentGalleryIndex = 0;
let filteredGallery = GALLERY;

function renderGallery(filter){
  galleryGrid.innerHTML = '';

  if(GALLERY.length === 0){
    galleryGrid.innerHTML = `
      <div class="empty-state reveal in" style="grid-column:1/-1;">
        <span class="triad">
          <svg viewBox="0 0 100 100" width="52" height="52" aria-hidden="true">
            <circle cx="50" cy="30" r="24" fill="#0B1F3A"/>
            <circle cx="30" cy="66" r="24" fill="#E8467D"/>
            <circle cx="70" cy="66" r="24" fill="#4A6FA5"/>
          </svg>
        </span>
        <h3>No photos yet</h3>
        <p>LOADING.......</p>
      </div>`;
    return;
  }

  filteredGallery = GALLERY.filter(g => filter==='all' || g.cat===filter);
  filteredGallery.forEach((g,i)=>{
    const item = document.createElement('div');
    item.className = 'gallery-item reveal in';
    item.innerHTML = `
      <div class="gallery-thumb">
        <img class="ph" src="${g.src}" alt="${g.caption || g.cat}" loading="lazy">
      </div>
      <div class="gallery-meta">
        <span>${g.caption || g.cat}</span>
      </div>
    `;

    const img = item.querySelector('.ph');
    img.addEventListener('error', ()=> {
      img.parentElement.innerHTML = `<div class="gallery-placeholder">${g.caption || g.cat}</div>`;
    });

    item.addEventListener('click', ()=> openLightbox(i));
    galleryGrid.appendChild(item);
  });
}
renderGallery('all');

document.getElementById('galleryFilterRow').addEventListener('click', e=>{
  if(!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('#galleryFilterRow .filter-btn').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  renderGallery(e.target.dataset.gfilter);
});

const galleryLightbox = document.getElementById('galleryLightbox');
function openLightbox(i){
  currentGalleryIndex = i;
  updateLightbox();
  galleryLightbox.classList.add('open');
}
function updateLightbox(){
  const g = filteredGallery[currentGalleryIndex];
  if(!g) return;
  document.getElementById('galleryBox').innerHTML = `<img src="${g.src}" alt="${g.caption || g.cat}" style="width:100%;height:100%;object-fit:contain;">`;
  document.getElementById('galleryCap').textContent = `${g.caption ? g.caption + ' — ' : ''}${g.cat}`;
}
document.getElementById('galleryClose').addEventListener('click', ()=> galleryLightbox.classList.remove('open'));
galleryLightbox.addEventListener('click', e=>{ if(e.target===galleryLightbox) galleryLightbox.classList.remove('open'); });
document.getElementById('galleryNext').addEventListener('click', ()=>{
  currentGalleryIndex = (currentGalleryIndex+1) % filteredGallery.length;
  updateLightbox();
});
document.getElementById('galleryPrev').addEventListener('click', ()=>{
  currentGalleryIndex = (currentGalleryIndex-1+filteredGallery.length) % filteredGallery.length;
  updateLightbox();
});

/* ============================================================
   HEADER SCROLL / MOBILE MENU
   ============================================================ */
const header = document.getElementById('site-header');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
});

const mobilePanel = document.getElementById('mobilePanel');
document.getElementById('hamburgerBtn').addEventListener('click', ()=> mobilePanel.classList.add('open'));
document.getElementById('closeMobBtn').addEventListener('click', ()=> mobilePanel.classList.remove('open'));
mobilePanel.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mobilePanel.classList.remove('open')));

/* ============================================================
   REVEAL ON SCROLL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
  });
},{threshold:0.12});
revealEls.forEach(el=> io.observe(el));

/* ============================================================
   COUNTER ANIMATION FOR STATS
   ============================================================ */
document.querySelectorAll('.stat-num[data-count]').forEach(el=>{
  const target = parseInt(el.dataset.count,10);
  let started = false;
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !started){
        started = true;
        let cur = 0;
        const step = Math.max(1, Math.round(target/40));
        const tick = ()=>{
          cur += step;
          if(cur >= target){ el.textContent = target; return; }
          el.textContent = cur;
          requestAnimationFrame(tick);
        };
        tick();
        obs.unobserve(el);
      }
    });
  },{threshold:0.5});
  obs.observe(el);
});
document.querySelectorAll('.stat-num[data-static]').forEach(el=>{
  el.textContent = el.dataset.static;
});

/* ============================================================
   FORMS (client-side only — no backend wired up)
   ============================================================ */
function wireForm(formId, successId){
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  form.addEventListener('submit', e=>{
    e.preventDefault();
    form.style.display = 'none';
    success.classList.add('show');
  });
}
wireForm('joinForm','joinSuccess');
wireForm('contactForm','contactSuccess');
