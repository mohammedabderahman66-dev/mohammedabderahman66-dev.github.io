const copy = {
  ar: {
    tagline: 'مطوّر أندرويد وويب وأدوات برمجية', navLabel: 'التنقل الرئيسي', projects: 'المشاريع', links: 'الروابط', about: 'عني',
    projectsTitle: 'المشاريع', linksTitle: 'روابط', aboutTitle: 'عني', all: 'الكل', android: 'أندرويد', web: 'ويب', tools: 'أدوات',
    filterLabel: 'تصفية المشاريع', linksIntro: 'أماكن أخرى أشارك فيها عملي.',
    bio: 'أبني تطبيقات أندرويد والويب وأدوات برمجية عملية، مع اهتمام بالواجهات الواضحة والتجارب السلسة.',
    fieldsLabel: 'مجالات العمل', developerTools: 'أدوات برمجية', name: 'عبد الرحمن',
    visit: 'زيارة', soon: 'قريباً', emptyTitle: 'لا توجد مشاريع معروضة حالياً', emptyText: 'تُضاف المشاريع بعد اعتماد تفاصيلها.',
    emptyLinks: 'لا توجد روابط إضافية حالياً',
    errorProjects: 'تعذر تحميل المشاريع أو أن بعض بياناتها غير صالحة.', errorLinks: 'تعذر تحميل الروابط أو أن بعض بياناتها غير صالحة.', language: 'Switch to English',
    category: {android:'أندرويد',web:'ويب',tools:'أدوات'}
  },
  en: {
    tagline: 'Android, web, and software tools developer', navLabel: 'Main navigation', projects: 'Projects', links: 'Links', about: 'About',
    projectsTitle: 'Projects', linksTitle: 'Links', aboutTitle: 'About', all: 'All', android: 'Android', web: 'Web', tools: 'Tools',
    filterLabel: 'Filter projects', linksIntro: 'Places where I share my work.',
    bio: 'I build practical Android and web apps, along with software tools, with a focus on clear interfaces and smooth experiences.',
    fieldsLabel: 'Areas of work', developerTools: 'Software tools', name: 'Abdulrahman',
    visit: 'Visit', soon: 'Coming soon', emptyTitle: 'No projects to show yet', emptyText: 'Projects will appear here after their details are approved.',
    emptyLinks: 'No other links yet',
    errorProjects: 'Could not load projects or some project data is invalid.', errorLinks: 'Could not load links or some link data is invalid.', language: 'التبديل إلى العربية',
    category: {android:'Android',web:'Web',tools:'Tools'}
  }
};

let language = 'ar';
let projects = [];
let links = [];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const panels = [...document.querySelectorAll('.tab-panel')];

function localized(value, lang, fallback = '') {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') return value[lang] || value[lang === 'ar' ? 'en' : 'ar'] || fallback;
  return fallback;
}

function localizedItem(item, key, lang, fallback = '') {
  const direct = item[`${key}${lang === 'ar' ? 'Ar' : 'En'}`] || item[`${key}${lang === 'ar' ? 'En' : 'Ar'}`];
  return localized(item[key], lang, direct || fallback) || direct || fallback;
}

function translatePage() {
  const t = copy[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t[node.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', t[node.dataset.i18nAria]); });
  document.querySelector('#language-toggle').setAttribute('aria-label', t.language);
  document.querySelector('#language-toggle').textContent = language === 'ar' ? 'EN' : 'عربي';
  document.querySelector('#profile-name').textContent = t.name;
  document.title = language === 'ar' ? 'عبد الرحمن — مطوّر مستقل' : 'Abdulrahman — Independent Developer';
  document.querySelector('meta[name="description"]').content = t.tagline;
  document.querySelector('meta[property="og:locale"]').content = language === 'ar' ? 'ar_AR' : 'en_US';
  document.querySelector('meta[property="og:title"]').content = language === 'ar' ? 'عبد الرحمن — مطوّر مستقل' : 'Abdulrahman — Independent Developer';
  document.querySelector('meta[property="og:description"]').content = t.tagline;
  renderProjects();
  renderLinks();
  refreshIcons();
}

function iconMarkup(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function renderProjects() {
  const list = document.querySelector('#project-list');
  const t = copy[language];
  const selected = document.querySelector('.filter-button.is-active')?.dataset.filter || 'all';
  list.replaceChildren();
  const filtered = projects.filter(project => selected === 'all' || project.category === selected);
  if (!projects.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `${iconMarkup('folder-open')}<div><strong>${t.emptyTitle}</strong><span>${t.emptyText}</span></div>`;
    list.append(empty);
    refreshIcons();
    return;
  }
  for (const project of filtered) list.append(renderProject(project));
  refreshIcons();
  animateItems([...list.children]);
}

function renderProject(project) {
  const t = copy[language];
  const titleText = localizedItem(project, 'title', language);
  const descText = localizedItem(project, 'description', language);
  const row = document.createElement('article');
  row.className = 'project-row';
  row.dataset.category = project.category;
  const icon = document.createElement('span');
  icon.className = 'row-icon';
  icon.innerHTML = iconMarkup(project.category === 'android' ? 'smartphone' : project.category === 'web' ? 'globe-2' : 'wrench');
  const text = document.createElement('div');
  text.className = 'row-copy';
  const title = document.createElement('h3'); title.textContent = titleText;
  const description = document.createElement('p'); description.textContent = descText;
  text.append(title, description);
  const actions = document.createElement('div'); actions.className = 'row-actions';
  const itemLinks = Array.isArray(project.links) ? project.links : (project.url ? [{label: project.category === 'web' ? 'Website' : 'GitHub', labelAr: project.category === 'web' ? 'الموقع' : 'GitHub', url: project.url}] : []);
  if (!itemLinks.length) {
    const coming = document.createElement('span'); coming.className = 'coming-soon'; coming.textContent = t.soon; actions.append(coming);
  }
  for (const item of itemLinks) {
    const url = safeExternalLink(item.url);
    if (!url) continue;
    const anchor = document.createElement('a'); anchor.className = 'small-link'; anchor.href = url; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
    const label = localizedItem(item, 'label', language, t.visit);
    anchor.append(document.createTextNode(label));
    if (/github/i.test(`${label} ${item.label || ''}`)) {
      const brand = document.createElement('img'); brand.src = 'assets/vendor/simple-icons-github-14.8.0.svg'; brand.alt = ''; brand.width = 14; brand.height = 14; anchor.prepend(brand);
    } else anchor.insertAdjacentHTML('beforeend', iconMarkup('arrow-up-right'));
    actions.append(anchor);
  }
  row.append(icon, text, actions);
  return row;
}

function renderLinks() {
  const list = document.querySelector('#link-list');
  list.replaceChildren();
  for (const item of links) {
    const url = safeExternalLink(item.url);
    if (!url) continue;
    const label = localizedItem(item, 'label', language, item.label || 'Link');
    const anchor = document.createElement('a');
    anchor.className = 'link-row'; anchor.href = url; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
    if (/github/i.test(`${label} ${item.label || ''}`)) {
      const brand = document.createElement('img'); brand.src = 'assets/vendor/simple-icons-github-14.8.0.svg'; brand.alt = ''; brand.width = 20; brand.height = 20; anchor.append(brand);
    } else {
      const icon = document.createElement('span'); icon.className = 'row-icon'; icon.innerHTML = iconMarkup('link-2'); anchor.append(icon);
    }
    const name = document.createElement('span'); name.textContent = label;
    const arrow = document.createElement('span'); arrow.className = 'link-arrow'; arrow.innerHTML = iconMarkup('arrow-up-right');
    anchor.append(name, arrow); list.append(anchor);
  }
  if (!list.children.length) {
    const note = document.createElement('p'); note.className = 'empty-links'; note.textContent = copy[language].emptyLinks; list.append(note);
  }
  refreshIcons();
  animateItems([...list.children]);
}

function safeExternalLink(url) {
  try { const parsed = new URL(url, location.href); return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : null; }
  catch { return null; }
}

function refreshIcons() { if (window.lucide) window.lucide.createIcons({attrs: { 'stroke-width': 1.7 }}); }
function animateItems(items) {
  if (reducedMotion || !window.Motion?.animate || !items.length) return;
  window.Motion.animate(items, {opacity: [0, 1], y: [5, 0]}, {duration: .22, delay: window.Motion.stagger(.035), easing: 'ease-out'});
}

function setTab(tab, moveFocus = false) {
  const target = document.querySelector(`#panel-${tab}`);
  if (!target) return;
  const buttons = [...document.querySelectorAll('.tab')];
  buttons.forEach(button => {
    const active = button.dataset.tab === tab;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    if (active && moveFocus) button.focus();
  });
  panels.forEach(panel => { panel.hidden = panel !== target; panel.classList.toggle('is-current', panel === target); });
  const activeTab = buttons.find(button => button.dataset.tab === tab);
  const indicator = document.querySelector('.tab-indicator');
  indicator.style.width = `${activeTab.offsetWidth}px`;
  indicator.style.left = `${activeTab.offsetLeft}px`;
  if (!reducedMotion && window.Motion?.animate) {
    window.Motion.animate(target, {opacity: [0, 1], y: [4, 0]}, {duration: .2, easing: 'ease-out'});
  }
}

function setupTabs() {
  const tabs = [...document.querySelectorAll('.tab')];
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setTab(tab.dataset.tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? direction : -direction) + tabs.length) % tabs.length;
      setTab(tabs[next].dataset.tab, true);
    });
  });
}

function setupFilters() {
  document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderProjects();
  }));
}

async function loadData(path, key, errorId) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('HTTP');
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Invalid data');
    if (key === 'projects') {
      const valid = data.filter(item => item && typeof item === 'object' && ['android', 'web', 'tools'].includes(item.category) && (item.title || item.titleAr || item.titleEn) && (item.description || item.descriptionAr || item.descriptionEn));
      projects = valid;
      if (valid.length !== data.length) throw new Error('Some project entries are invalid');
    }
    if (key === 'links') {
      const valid = data.filter(item => item && typeof item === 'object' && (item.label || item.labelAr || item.labelEn) && typeof item.url === 'string' && safeExternalLink(item.url));
      links = valid;
      if (valid.length !== data.length) throw new Error('Some links are invalid');
    }
  } catch {
    document.querySelector(`#${errorId}`).textContent = copy[language][key === 'projects' ? 'errorProjects' : 'errorLinks'];
    document.querySelector(`#${errorId}`).hidden = false;
  }
  if (key === 'projects') renderProjects(); else renderLinks();
}

document.querySelector('#year').textContent = new Date().getFullYear();
try { language = localStorage.getItem('profile-language') === 'en' ? 'en' : 'ar'; } catch { language = 'ar'; }
document.querySelector('#language-toggle').addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('profile-language', language); } catch { /* Storage may be disabled. */ }
  translatePage();
  const activeTab = document.querySelector('.tab.is-active')?.dataset.tab || 'projects';
  setTab(activeTab);
});
setupTabs(); setupFilters(); translatePage();
setTab('projects');
loadData('data/projects.json', 'projects', 'projects-error');
loadData('data/links.json', 'links', 'links-error');
