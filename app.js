const categories = {
  android: 'أندرويد',
  web: 'ويب',
  tools: 'أدوات',
};

function showError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

function safeExternalLink(url) {
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch {
    return null;
  }
}

function renderProject(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.category = project.category;

  const top = document.createElement('div');
  top.className = 'project-top';
  const mark = document.createElement('span');
  mark.className = 'project-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = project.mark || project.title.trim().slice(0, 1);
  const category = document.createElement('span');
  category.className = 'project-category';
  category.textContent = categories[project.category];
  top.append(mark, category);

  const body = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.textContent = project.description;
  body.append(title, description);
  article.append(top, body);

  const href = project.url ? safeExternalLink(project.url) : null;
  const link = document.createElement(href ? 'a' : 'span');
  link.className = 'project-link';
  if (href) {
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.append(document.createTextNode(href ? 'زيارة المشروع' : 'قريباً'));
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = href ? '↗' : '·';
  link.append(arrow);
  article.append(link);
  return article;
}

function validateProjects(data) {
  if (!Array.isArray(data)) throw new Error('يجب أن تكون بيانات المشاريع قائمة.');
  return data.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error(`بيانات المشروع رقم ${index + 1} غير صالحة.`);
    if (typeof item.title !== 'string' || !item.title.trim()) throw new Error(`اسم المشروع رقم ${index + 1} مفقود.`);
    if (typeof item.description !== 'string' || !item.description.trim()) throw new Error(`وصف المشروع «${item.title}» مفقود.`);
    if (!Object.hasOwn(categories, item.category)) throw new Error(`تصنيف المشروع «${item.title}» غير صالح.`);
    if (item.url != null && typeof item.url !== 'string') throw new Error(`رابط المشروع «${item.title}» غير صالح.`);
    return item;
  });
}

async function loadProjects() {
  const grid = document.querySelector('#project-grid');
  const error = document.querySelector('#projects-error');
  try {
    const response = await fetch('data/projects.json');
    if (!response.ok) throw new Error('تعذر تحميل ملف المشاريع.');
    const projects = validateProjects(await response.json());
    if (!projects.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const title = document.createElement('strong');
      title.textContent = 'ستظهر المشاريع المختارة هنا قريباً';
      const note = document.createElement('span');
      note.textContent = 'أضيف المشاريع بعد مراجعتها واعتماد تفاصيلها.';
      empty.append(title, note);
      grid.append(empty);
      return;
    }
    grid.append(...projects.map(renderProject));
  } catch (reason) {
    showError(error, `لم نتمكن من عرض المشاريع: ${reason.message || 'خطأ غير معروف'}`);
  }
}

function validateLinks(data) {
  if (!Array.isArray(data)) throw new Error('يجب أن تكون بيانات الروابط قائمة.');
  return data.map((item, index) => {
    if (!item || typeof item.label !== 'string' || !item.label.trim()) throw new Error(`اسم الرابط رقم ${index + 1} غير صالح.`);
    if (typeof item.url !== 'string' || !safeExternalLink(item.url)) throw new Error(`عنوان الرابط «${item.label}» غير صالح.`);
    return item;
  });
}

async function loadLinks() {
  const container = document.querySelector('#social-links');
  const error = document.querySelector('#links-error');
  try {
    const response = await fetch('data/links.json');
    if (!response.ok) throw new Error('تعذر تحميل ملف الروابط.');
    const links = validateLinks(await response.json());
    for (const item of links) {
      const link = document.createElement('a');
      link.href = safeExternalLink(item.url);
      link.textContent = item.label;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      container.append(link);
    }
  } catch (reason) {
    showError(error, `تعذر عرض بعض الروابط: ${reason.message || 'خطأ غير معروف'}`);
  }
}

function setupFilters() {
  const buttons = [...document.querySelectorAll('.filter-button')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      for (const item of buttons) {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      }
      for (const card of document.querySelectorAll('.project-card')) {
        card.hidden = selected !== 'all' && card.dataset.category !== selected;
      }
    });
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
setupFilters();
loadProjects();
loadLinks();
