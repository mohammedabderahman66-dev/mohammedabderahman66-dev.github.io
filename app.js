const translations = {
  ar: {
    tagline: 'أطوّر تطبيقات أندرويد والويب وأدوات برمجية',
    sheetKicker: 'استكشف', platforms: 'المنصات', projects: 'المشاريع', about: 'عني',
    navLabel: 'التنقل الرئيسي', contactLabel: 'روابط التواصل', emailLabel: 'البريد الإلكتروني',
    closeLabel: 'إغلاق اللوحة', visit: 'زيارة المنصة', soon: 'قريباً',
    platformsIntro: 'مساحات أعمل عليها.', projectsIntro: 'أدوات برمجية صغيرة ومفيدة.',
    projectsEmpty: 'لا توجد أدوات معروضة حالياً.',
    aboutText: 'أبني تطبيقات أندرويد والويب وأدوات برمجية، وأهتم بتجربة واضحة وسهلة.',
    aboutContact: 'للتواصل', dataError: 'تعذر تحميل بعض المعلومات الآن.',
    language: 'Switch to English'
  },
  en: {
    tagline: 'Building Android and web apps, and software tools',
    sheetKicker: 'Explore', platforms: 'Platforms', projects: 'Projects', about: 'About',
    navLabel: 'Main navigation', contactLabel: 'Contact links', emailLabel: 'Email',
    closeLabel: 'Close panel', visit: 'Visit platform', soon: 'Coming soon',
    platformsIntro: 'Places I am building.', projectsIntro: 'Small, useful software tools.',
    projectsEmpty: 'No tools to show yet.',
    aboutText: 'I build Android and web apps and software tools, with a focus on clear, easy experiences.',
    aboutContact: 'Get in touch', dataError: 'Some information could not be loaded.',
    language: 'التبديل إلى العربية'
  }
};

const panels = ['platforms', 'projects', 'about'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let language = 'ar';
let activePanel = null;
let platformData = [];
let projectData = [];
let linkData = [];
let dataFailed = false;

function localized(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') return value[language] || value[language === 'ar' ? 'en' : 'ar'] || '';
  return '';
}

function icon(name) {
  const element = document.createElement('i');
  element.dataset.lucide = name;
  element.setAttribute('aria-hidden', 'true');
  return element;
}

function renderPlatforms(container) {
  const intro = document.createElement('p');
  intro.className = 'panel-intro';
  intro.textContent = translations[language].platformsIntro;
  container.append(intro);

  const list = document.createElement('div');
  list.className = 'platform-list';
  for (const platform of platformData) {
    const card = document.createElement('article');
    card.className = 'platform-card';
    const badge = document.createElement('span');
    badge.className = 'platform-icon';
    badge.append(icon(platform.icon || 'circle'));
    const copy = document.createElement('div');
    copy.className = 'platform-copy';
    const title = document.createElement('h3');
    title.textContent = localized(platform.title);
    const description = document.createElement('p');
    description.textContent = localized(platform.description);
    copy.append(title, description);
    card.append(badge, copy);
    const url = safeUrl(platform.url);
    if (url) {
      const link = document.createElement('a');
      link.className = 'platform-action';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${translations[language].visit}: ${title.textContent}`);
      link.append(icon('arrow-up-right'));
      card.append(link);
    } else {
      const soon = document.createElement('span');
      soon.className = 'soon-label';
      soon.textContent = translations[language].soon;
      card.append(soon);
    }
    list.append(card);
  }
  container.append(list);
}

function renderProjects(container) {
  const intro = document.createElement('p');
  intro.className = 'panel-intro';
  intro.textContent = translations[language].projectsIntro;
  container.append(intro);

  if (!projectData.length) {
    const empty = document.createElement('p');
    empty.className = 'quiet-empty';
    empty.textContent = translations[language].projectsEmpty;
    container.append(empty);
    return;
  }

  const list = document.createElement('div');
  list.className = 'project-list';
  for (const project of projectData) {
    const row = document.createElement('article');
    row.className = 'project-row';
    const mark = document.createElement('span');
    mark.className = 'project-icon';
    mark.append(icon(project.icon || 'terminal'));
    const copy = document.createElement('div');
    copy.className = 'project-copy';
    const title = document.createElement('h3');
    title.textContent = localized(project.title);
    const description = document.createElement('p');
    description.textContent = localized(project.description);
    copy.append(title, description);
    const link = safeUrl(project.url);
    row.append(mark, copy);
    if (link) {
      const action = document.createElement('a');
      action.className = 'project-action';
      action.href = link;
      action.target = '_blank';
      action.rel = 'noopener noreferrer';
      action.setAttribute('aria-label', `${translations[language].visit}: ${title.textContent}`);
      action.append(icon('arrow-up-right'));
      row.append(action);
    }
    list.append(row);
  }
  container.append(list);
}

function renderAbout(container) {
  const text = document.createElement('p');
  text.className = 'about-copy';
  text.textContent = translations[language].aboutText;
  container.append(text);
  const label = document.createElement('p');
  label.className = 'about-label';
  label.textContent = translations[language].aboutContact;
  container.append(label);
  const list = document.createElement('div');
  list.className = 'about-links';
  for (const item of linkData) list.append(contactLink(item));
  container.append(list);
}

function contactLink(item) {
  const link = document.createElement('a');
  link.className = 'about-link';
  link.href = item.url;
  if (item.url.startsWith('https:')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  if (item.icon === 'github') {
    const image = document.createElement('img');
    image.src = 'assets/vendor/simple-icons-github-14.8.0.svg';
    image.alt = '';
    image.width = 20;
    image.height = 20;
    link.append(image);
  } else link.append(icon(item.icon || 'link-2'));
  const text = document.createElement('span');
  text.textContent = localized(item.label);
  link.append(text);
  return link;
}

function safeUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const parsed = new URL(value, location.href);
    return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

function drawPanel() {
  const container = document.querySelector('#sheet-content');
  container.replaceChildren();
  const title = document.querySelector('#sheet-title');
  title.textContent = translations[language][activePanel] || translations[language].platforms;
  if (dataFailed) {
    const error = document.createElement('p');
    error.className = 'data-error';
    error.textContent = translations[language].dataError;
    container.append(error);
  }
  if (activePanel === 'platforms') renderPlatforms(container);
  if (activePanel === 'projects') renderProjects(container);
  if (activePanel === 'about') renderAbout(container);
  refreshIcons();
  animatePanelContent();
}

function openPanel(panel) {
  const wasOpen = activePanel !== null;
  activePanel = panel;
  document.body.dataset.panel = panel;
  document.querySelector('#content-sheet').setAttribute('aria-hidden', 'false');
  document.querySelectorAll('.nav-item').forEach(button => {
    const selected = button.dataset.panel === panel;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  drawPanel();
  if (!reducedMotion && window.Motion?.animate && !wasOpen) {
    window.Motion.animate(document.querySelector('#content-sheet'), { y: ['100%', '0%'] }, { duration: .34, easing: 'ease-out' });
  }
}

function closePanel() {
  activePanel = null;
  document.body.removeAttribute('data-panel');
  document.querySelector('#content-sheet').setAttribute('aria-hidden', 'true');
  document.querySelectorAll('.nav-item').forEach(button => {
    button.classList.remove('is-active');
    button.setAttribute('aria-selected', 'false');
  });
  document.querySelector('#language-toggle').focus({ preventScroll: true });
}

function animatePanelContent() {
  const children = [...document.querySelector('#sheet-content').children];
  if (reducedMotion || !window.Motion?.animate || !children.length) return;
  window.Motion.animate(children, { opacity: [0, 1], y: [7, 0] }, {
    duration: .24, delay: window.Motion.stagger(.045), easing: 'ease-out'
  });
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.7 } });
}

function translatePage() {
  const strings = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', strings[element.dataset.i18nAria]);
  });
  const toggle = document.querySelector('#language-toggle');
  toggle.textContent = language === 'ar' ? 'EN' : 'ع';
  toggle.setAttribute('aria-label', strings.language);
  document.querySelector('#profile-name').textContent = language === 'ar' ? 'عبد الرحمن' : 'Abderahman';
  document.querySelector('.avatar').alt = language === 'ar' ? 'الصورة الشخصية لعبد الرحمن' : 'Portrait of Abderahman';
  document.title = language === 'ar' ? 'عبد الرحمن — Abderahman' : 'Abderahman — Android, Web & Software';
  document.querySelector('meta[name="description"]').content = strings.tagline;
  document.querySelector('meta[property="og:locale"]').content = language === 'ar' ? 'ar_AR' : 'en_US';
  if (activePanel) drawPanel();
  refreshIcons();
}

async function loadData(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('request failed');
    const value = await response.json();
    if (!Array.isArray(value)) throw new Error('invalid data');
    return value;
  } catch {
    dataFailed = true;
    return [];
  }
}

try {
  language = localStorage.getItem('profile-language') === 'en' ? 'en' : 'ar';
} catch { /* Storage may be unavailable. */ }

document.querySelector('#language-toggle').addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('profile-language', language); } catch { /* Storage may be unavailable. */ }
  translatePage();
});
document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => {
  if (activePanel === button.dataset.panel) closePanel();
  else openPanel(button.dataset.panel);
}));
document.querySelector('#sheet-close').addEventListener('click', closePanel);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activePanel) closePanel();
});

translatePage();
refreshIcons();
Promise.all([loadData('data/platforms.json'), loadData('data/projects.json'), loadData('data/links.json')]).then(([platforms, projects, links]) => {
  platformData = platforms;
  projectData = projects.filter(item => item && item.category === 'tools');
  linkData = links.filter(item => item && typeof item.url === 'string' && (item.url.startsWith('mailto:') || safeUrl(item.url)));
  if (activePanel) drawPanel();
});
