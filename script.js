// ─── LANGUAGE ───────────────────────────────────────────────
let currentLang = 'en';
function setLang(lang) {
  currentLang = lang;
  document.body.classList.toggle('lang-np', lang === 'np');
  document.getElementById('btnEN').classList.toggle('active', lang === 'en');
  document.getElementById('btnNP').classList.toggle('active', lang === 'np');
}

// ─── NAV ────────────────────────────────────────────────────
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ─── TOAST ──────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ─── NOTICES ────────────────────────────────────────────────
let notices = [
  { id: 1, title: 'Admission Open for Academic Year 2083', titleNp: 'शैक्षिक वर्ष २०८१/२०८२ का लागि भर्ना खुला', date: '2024-01-15', lang: 'both', priority: 'urgent', content: 'We are pleased to announce that admissions are now open for PG to Class 8. Limited seats available. Please contact the school office for more details.', contentNp: 'हामी घोषणा गर्न पाउँदा खुसी छौं कि PG देखि कक्षा ८ सम्मका लागि भर्ना अहिले खुला छ। सीमित सिटहरू उपलब्ध छन्। थप विवरणको लागि कृपया विद्यालय कार्यालयमा सम्पर्क गर्नुहोस्।', image: null },
  { id: 2, title: 'Annual Sports Day - February 15, 2024', titleNp: 'वार्षिक खेलकुद दिवस - फेब्रुअरी १५, २०२४', date: '2024-01-10', lang: 'both', priority: 'normal', content: 'Annual Sports Day will be held on February 15, 2024. All students are requested to participate in their respective sports events. Parents are warmly invited.', contentNp: 'वार्षिक खेलकुद दिवस फेब्रुअरी १५, २०२४ मा आयोजना गरिनेछ। सबै विद्यार्थीहरूलाई आफ्नो सम्बन्धित खेलकुद कार्यक्रमहरूमा भाग लिन अनुरोध गरिन्छ।', image: null },
  { id: 3, title: 'Parent-Teacher Meeting Notice', titleNp: 'अभिभावक-शिक्षक बैठक सूचना', date: '2024-01-05', lang: 'np', priority: 'normal', content: 'A parent-teacher meeting will be organized on January 20, 2024 at 10:00 AM. Attendance of all parents is mandatory.', contentNp: 'जनवरी २०, २०२४ मा बिहान १०:०० बजे अभिभावक-शिक्षक बैठक आयोजना गरिनेछ। सबै अभिभावकहरूको उपस्थिति अनिवार्य छ।', image: null },
  { id: 4, title: 'Scholarship Examination - January 25', titleNp: '', date: '2024-01-03', lang: 'en', priority: 'normal', content: 'Scholarship examination for new admissions will be held on January 25, 2024. Students scoring 80% or above will receive merit scholarships.', contentNp: '', image: null },
];
let noticeFilter = 'all';
let uploadedImageData = null;

function renderNotices() {
  const list = document.getElementById('noticesList');
  let filtered = notices;
  if (noticeFilter === 'urgent') filtered = notices.filter(n => n.priority === 'urgent');
  else if (noticeFilter === 'en') filtered = notices.filter(n => n.lang === 'en' || n.lang === 'both');
  else if (noticeFilter === 'np') filtered = notices.filter(n => n.lang === 'np' || n.lang === 'both');

  if (filtered.length === 0) {
    list.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted)">No notices found / कुनै सूचना फेला परेन</div>`;
    return;
  }

  list.innerHTML = filtered.map(n => {
    const d = new Date(n.date);
    const day = d.getDate();
    const month = d.toLocaleString('en', { month: 'short' });
    const isUrgent = n.priority === 'urgent';
    const isNp = n.lang === 'np';
    const title = currentLang === 'np' && n.titleNp ? n.titleNp : n.title;
    const preview = currentLang === 'np' && n.contentNp ? n.contentNp : n.content;
    return `<div class="notice-item ${isUrgent ? 'urgent' : isNp ? 'nepali' : ''}" onclick="openNotice(${n.id})">
      <div class="notice-date-box">
        <span class="day">${day}</span>
        <span class="month">${month}</span>
      </div>
      <div class="notice-content">
        <div class="notice-title">${title}</div>
        <div class="notice-preview">${preview.substring(0, 100)}${preview.length > 100 ? '...' : ''}</div>
        <div class="notice-tags">
          ${n.lang === 'en' || n.lang === 'both' ? '<span class="ntag en">EN</span>' : ''}
          ${n.lang === 'np' || n.lang === 'both' ? '<span class="ntag np">NP</span>' : ''}
          ${isUrgent ? '<span class="ntag urgent">🚨 URGENT</span>' : ''}
          ${n.image ? '<span class="ntag en" style="background:#FFF8E1;color:#E65100">📷 IMAGE</span>' : ''}
        </div>
      </div>
      <div class="notice-action" onclick="event.stopPropagation()">
        <button onclick="openNotice(${n.id})">👁 View</button>
        ${n.content ? `<button onclick="downloadNotice(${n.id})">⬇ Download</button>` : ''}
        <button class="del-btn" onclick="deleteNotice(${n.id})">🗑 Delete</button>
      </div>
    </div>`;
  }).join('');
}

function filterNotices(filter, btn) {
  noticeFilter = filter;
  document.querySelectorAll('.notice-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderNotices();
}

function openNotice(id) {
  const n = notices.find(x => x.id === id);
  if (!n) return;
  const title = currentLang === 'np' && n.titleNp ? n.titleNp : n.title;
  const content = currentLang === 'np' && n.contentNp ? n.contentNp : n.content;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = `
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:1rem">📅 ${new Date(n.date).toLocaleDateString('en-NP', {year:'numeric',month:'long',day:'numeric'})}</p>
    ${n.image ? `<img src="${n.image}" style="width:100%;border-radius:10px;margin-bottom:1rem">` : ''}
    <p style="line-height:1.8;color:var(--text)">${content}</p>
    ${n.contentNp && n.lang === 'both' ? `<hr style="margin:1rem 0;border-color:#E3F2FD"><p style="line-height:1.8;color:var(--text)">${n.contentNp}</p>` : ''}
    <div style="margin-top:1.5rem">
      <button class="btn btn-primary" onclick="downloadNotice(${n.id})" style="font-size:13px">⬇ Download Notice</button>
    </div>`;
  document.getElementById('noticeModal').classList.add('open');
}

function closeModal() {
  document.getElementById('noticeModal').classList.remove('open');
}

function deleteNotice(id) {
  if (confirm('Delete this notice?')) {
    notices = notices.filter(n => n.id !== id);
    renderNotices();
    showToast('✅ Notice deleted successfully!');
  }
}

function downloadNotice(id) {
  const n = notices.find(x => x.id === id);
  if (!n) return;
  const content = `SHREE LITTLE PARADISE BASIC BOARDING SCHOOL\nMarching towards the light\nAalital-5, Gobas, Dadeldhura, Nepal\n\n` +
    `NOTICE\n${'='.repeat(50)}\n\nTitle: ${n.title}\nDate: ${n.date}\n\n${n.content}\n\n${n.contentNp || ''}`;
  const blob = new Blob([content], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `notice_${n.id}.txt`;
  a.click();
  showToast('📥 Notice downloaded!');
}

function handleImageUpload(input) {
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => { uploadedImageData = e.target.result; };
    reader.readAsDataURL(file);
    document.getElementById('uploadedFileName').textContent = '✅ ' + file.name;
  }
}

function postNotice() {
  const title = document.getElementById('noticeTitle').value.trim();
  const content = document.getElementById('noticeContent').value.trim();
  const date = document.getElementById('noticeDate').value || new Date().toISOString().split('T')[0];
  const lang = document.getElementById('noticeLang').value;
  const priority = document.getElementById('noticePriority').value;
  if (!title) { alert('Please enter a notice title / कृपया सूचनाको शीर्षक लेख्नुहोस्'); return; }
  notices.unshift({ id: Date.now(), title, titleNp: lang === 'np' ? title : '', date, lang, priority, content, contentNp: lang === 'np' ? content : '', image: uploadedImageData });
  renderNotices();
  clearNoticeForm();
  showToast('📢 Notice posted successfully!');
}

function clearNoticeForm() {
  ['noticeTitle', 'noticeDate', 'noticeContent'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('noticeLang').value = 'en';
  document.getElementById('noticePriority').value = 'normal';
  document.getElementById('uploadedFileName').textContent = '';
  uploadedImageData = null;
}

// ─── GALLERY ────────────────────────────────────────────────
const galleryItems = [
  { cat: 'classroom', icon: '📚', label: 'Classroom Learning', color: '#1565C0,#2196F3', wide: true },
  { cat: 'activities', icon: '🎨', label: 'Art & Drawing', color: '#E91E63,#F06292' },
  { cat: 'sports', icon: '⚽', label: 'Sports Day', color: '#388E3C,#66BB6A' },
  { cat: 'events', icon: '🎉', label: 'Annual Function', color: '#F57C00,#FFA726', tall: true },
  { cat: 'classroom', icon: '💻', label: 'Computer Lab', color: '#5C6BC0,#9FA8DA' },
  { cat: 'activities', icon: '🎭', label: 'Cultural Program', color: '#7B1FA2,#CE93D8' },
  { cat: 'sports', icon: '🏃', label: 'Athletics', color: '#0097A7,#4DD0E1' },
  { cat: 'events', icon: '🏆', label: 'Prize Distribution', color: '#D32F2F,#E57373' },
  { cat: 'classroom', icon: '📖', label: 'Reading Time', color: '#00796B,#4DB6AC' },
  { cat: 'activities', icon: '🎵', label: 'Music Class', color: '#1565C0,#64B5F6' },
  { cat: 'sports', icon: '🏸', label: 'Badminton', color: '#558B2F,#AED581' },
  { cat: 'events', icon: '🎪', label: 'School Carnival', color: '#E65100,#FFB74D' },
];
let galleryFilter = 'all';

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const filtered = galleryFilter === 'all' ? galleryItems : galleryItems.filter(g => g.cat === galleryFilter);
  grid.innerHTML = filtered.map((g, i) =>
    `<div class="gallery-item${g.wide ? ' wide' : ''}${g.tall ? ' tall' : ''}" onclick="openLightbox(${i})">
      <div class="gal-placeholder" style="background:linear-gradient(135deg,#${g.color.replace(',','_').split('_')[0].replace('#','')},#${g.color.split(',')[1].replace('#','').trim()})">
        <span style="font-size:${g.wide||g.tall?'3.5':'2.5'}rem">${g.icon}</span>
        <span>${g.label}</span>
        <span class="gallery-category" style="background:rgba(255,255,255,0.2);padding:2px 8px;border-radius:8px">${g.cat.toUpperCase()}</span>
      </div>
      <div class="gallery-overlay">👁</div>
    </div>`
  ).join('');
}

function filterGallery(cat, btn) {
  galleryFilter = cat;
  document.querySelectorAll('.gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery();
}

function openLightbox(i) {
  const filtered = galleryFilter === 'all' ? galleryItems : galleryItems.filter(g => g.cat === galleryFilter);
  const g = filtered[i];
  const lb = document.getElementById('lightbox');
  const lbc = document.getElementById('lightboxContent');
  lbc.innerHTML = `<div style="width:60vw;height:70vh;max-width:800px;background:linear-gradient(135deg,#${g.color.split(',')[0].replace('#','').trim()},#${g.color.split(',')[1].replace('#','').trim()});border-radius:12px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px">
    <span style="font-size:5rem">${g.icon}</span>
    <span style="font-size:1.5rem;font-weight:700;color:white">${g.label}</span>
    <span style="font-size:0.9rem;color:rgba(255,255,255,0.8);text-transform:uppercase;letter-spacing:2px">${g.cat}</span>
  </div>`;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ─── ADMIN ──────────────────────────────────────────────────
function toggleAdmin() {
  const p = document.getElementById('admin-panel');
  p.classList.toggle('open');
  if (p.classList.contains('open')) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── CONTACT ────────────────────────────────────────────────
function sendContact() {
  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const msg = document.getElementById('cMessage').value.trim();
  if (!name || !phone) { alert('Please fill in your name and phone number.'); return; }
  ['cName','cPhone','cEmail','cMessage'].forEach(id => document.getElementById(id).value = '');
  showToast('✅ Message sent! We\'ll contact you soon. / सन्देश पठाइयो! हामी छिट्टै सम्पर्क गर्नेछौं।');
}

// ─── MODAL CLOSE ────────────────────────────────────────────
document.getElementById('noticeModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeLightbox(); } });

// ─── INIT ───────────────────────────────────────────────────
document.getElementById('noticeDate').value = new Date().toISOString().split('T')[0];
renderNotices();
renderGallery();

// SMOOTH ACTIVE NAV LINKS
window.addEventListener('scroll', () => {
  const sections = ['home','about','admissions','academics','features','notices','gallery','contact'];
  const scrollPos = window.scrollY + 100;
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.background = a.getAttribute('href') === '#' + id ? 'var(--sky-light)' : '';
        a.style.color = a.getAttribute('href') === '#' + id ? 'var(--sky-dark)' : '';
      });
    }
  });
});