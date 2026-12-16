(() => {
  const root = document.documentElement;
  const language = document.querySelector('#language');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  const bar = document.querySelector('.masthead');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const filters = [...document.querySelectorAll('[data-filter]')];
  const papers = [...document.querySelectorAll('[data-area]')];
  const query = document.querySelector('#paper-query');
  const year = document.querySelector('#paper-year');
  const clearPapers = document.querySelector('#clear-papers');
  const projectFilters = [...document.querySelectorAll('[data-role]')];
  const projects = [...document.querySelectorAll('[data-group]')];
  const english = () => root.lang === 'en';
  const showFullLists = new URLSearchParams(location.search).get('view') === 'all';

  // Preserve the Chinese text in the HTML so the site also works without JS.
  const originalTitle = document.title;
  const translations = [...document.querySelectorAll('[data-en], [data-label]')].map(el => ({
    el, text: el.textContent, label: el.getAttribute('aria-label')
  }));
  function setLanguage(en) {
    root.lang = en ? 'en' : 'zh-CN';
    document.title = en ? 'Ming Fan | Xi’an Jiaotong University' : originalTitle;
    query.placeholder = en ? 'Title, author or venue' : '题名、作者、会议或期刊';
    for (const {el, text, label} of translations) {
      if (el.dataset.en) el.textContent = en ? el.dataset.en : text;
      if (label) el.setAttribute('aria-label', en ? el.dataset.label : label);
    }
  }
  setLanguage(new URLSearchParams(location.search).get('lang') === 'en');
  language.addEventListener('click', () => {
    const en = root.lang !== 'en';
    setLanguage(en);
    renderPapers();
    renderProjects();
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (en) url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    highlight();
  });

  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', event => {
    toggleMenu(!nav.classList.contains('open'));
    if (event.detail === 0 && nav.classList.contains('open')) links[0].focus();
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('#menu, #language')) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  bar.addEventListener('focusout', event => {
    if (!bar.contains(event.relatedTarget)) toggleMenu(false);
  });
  matchMedia('(max-width: 1040px)').addEventListener('change', () => toggleMenu(false));
  function highlight() {
    const offset = bar.offsetHeight + 60;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset) active = index;
    });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      const target = links.findIndex(link => link.hash === location.hash);
      active = target >= 0 && sections[target].getBoundingClientRect().top >= bar.offsetHeight - 1
        ? target : sections.length - 1;
    }
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlight, {passive: true});
  window.addEventListener('resize', highlight);
  window.addEventListener('hashchange', highlight);

  // The complete lists live in HTML. Only shorten them in the unfiltered view.
  function catalogue(sectionId, items, limit, counter, noun, unit) {
    const section = document.getElementById(sectionId);
    const buttons = section.querySelectorAll('.expand');
    const count = document.getElementById(counter);
    let expanded = showFullLists;
    const render = sectionId === 'projects' ? renderProjects : renderPapers;
    buttons.forEach(button => button.addEventListener('click', () => {
      expanded = !expanded;
      render();
      if (!expanded && button.closest('.list-foot')) {
        buttons[0].focus({preventScroll: true});
        section.scrollIntoView();
      }
    }));
    return (include, filtered, showAll) => {
      if (showAll !== undefined) expanded = showAll;
      const en = english();
      let matches = 0;
      for (const item of items) {
        const match = include(item);
        if (match) matches++;
        item.hidden = !match || (!filtered && !expanded && matches > limit);
      }
      const shortened = !expanded && !filtered && matches > limit;
      const amount = shortened ? limit + ' / ' + matches : String(matches);
      count.textContent = en ? amount + ' ' + noun + (matches === 1 ? '' : 's') : amount + ' ' + unit;
      buttons.forEach(button => {
        button.hidden = filtered || matches <= limit;
        button.setAttribute('aria-expanded', String(expanded));
        if (expanded) button.textContent = en ? 'Show fewer' : '收起';
        else if (button.closest('.totals')) button.textContent = en ? 'Show all' : '展开全部';
        else button.textContent = en ? 'Show all ' + matches + ' ' + noun + 's' : '展开全部 ' + matches + ' ' + unit;
      });
      return matches;
    };
  }
  let role = 'all';
  const showProjects = catalogue('projects', projects, 6, 'project-count', 'project', '项');
  function renderProjects(showAll) {
    projectFilters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.role === role)));
    showProjects(item => role === 'all' || item.dataset.group === role, role !== 'all', showAll);
  }
  projectFilters.forEach(button => button.addEventListener('click', () => {
    role = button.dataset.role;
    renderProjects(role === 'all');
  }));

  let topic = 'all';
  const showPapers = catalogue('publications', papers, 7, 'count', 'publication', '篇');
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu, '');
  const index = new Map(papers.map(paper => [paper, {
    areas: paper.dataset.area.split(' '),
    year: paper.querySelector('time').textContent,
    text: normalize(paper.textContent + (paper.dataset.alias || ''))
  }]));
  const years = new Set([...index.values()].map(entry => entry.year));
  [...years].sort().reverse().forEach(value => year.add(new Option(value, value)));
  function renderPapers(showAll) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === topic)));
    const terms = query.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    const filtered = Boolean(terms.length || year.value || topic !== 'all');
    const count = showPapers(paper => {
      const entry = index.get(paper);
      const inTopic = topic === 'all' || (topic === 'selected' ? paper.hasAttribute('data-selected') : entry.areas.includes(topic));
      return inTopic && (!year.value || year.value === entry.year) && terms.every(term => entry.text.includes(term));
    }, filtered, showAll);
    clearPapers.hidden = !filtered;
    document.querySelector('.no-results').hidden = count !== 0;
    highlight();
  }
  function showTopic(value) {
    query.value = '';
    year.value = '';
    topic = value;
    renderPapers(showFullLists);
  }
  filters.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.filter;
    renderPapers(topic === 'all');
  }));
  query.addEventListener('input', () => renderPapers(false));
  year.addEventListener('change', () => renderPapers(false));
  clearPapers.addEventListener('click', () => {
    showTopic('all');
    query.focus({preventScroll: true});
  });
  document.querySelectorAll('[data-topic]').forEach(link => {
    link.addEventListener('click', () => showTopic(link.dataset.topic));
  });
  nav.querySelector('[href="#publications"]').addEventListener('click', () => showTopic('all'));

  const notice = document.querySelector('#notice');
  let noticeTimer;
  document.querySelectorAll('.copy').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const email = button.previousElementSibling;
      const en = root.lang === 'en';
      try {
        await navigator.clipboard.writeText(email.textContent);
        notice.textContent = en ? 'Email address copied' : '邮箱地址已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        notice.textContent = en ? 'Address selected. Copy it manually.' : '已选中邮箱地址，请手动复制';
      }
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => { notice.textContent = ''; }, 2500);
    });
  });

  root.classList.add('ready');
  menu.hidden = false;
  language.hidden = false;
  document.querySelectorAll('.catalog-tools, .paper-summary').forEach(el => { el.hidden = false; });
  renderProjects();
  renderPapers();
  highlight();
})();
