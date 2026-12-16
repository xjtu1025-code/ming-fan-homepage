(() => {
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const english = () => root.lang === 'en';
  const language = document.querySelector('#language');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');

  // Continue to support links shared before the lists moved off the homepage.
  if (page === 'index') {
    const anchor = location.hash.slice(1);
    const lang = params.get('lang') === 'en' ? '?lang=en' : '';
    if (['about', 'education', 'experience', 'research', 'contact'].includes(anchor)) {
      location.replace('./profile.html' + lang + location.hash);
      return;
    }
    if (params.get('view') === 'all' && ['projects', 'publications'].includes(anchor)) {
      location.replace('./' + anchor + '.html' + lang);
      return;
    }
    if (anchor === 'patents') {
      location.replace('./patents.html' + lang);
      return;
    }
  }

  const translations = [...document.querySelectorAll('[data-en], [data-label]')].map(el => ({
    el, text: el.textContent, label: el.getAttribute('aria-label')
  }));
  const localLinks = [...document.querySelectorAll('a[href^="./"]')].map(a => [a, a.getAttribute('href')]);
  function setLanguage(en) {
    root.lang = en ? 'en' : 'zh-CN';
    for (const {el, text, label} of translations) {
      if (el.dataset.en) el.textContent = en ? el.dataset.en : text;
      if (label) el.setAttribute('aria-label', en ? el.dataset.label : label);
    }
    for (const [link, path] of localLinks) {
      const url = new URL(path, location.href);
      if (en) url.searchParams.set('lang', 'en');
      link.href = url.href;
    }
  }
  setLanguage(params.get('lang') === 'en');
  language.addEventListener('click', () => {
    const en = !english();
    setLanguage(en);
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      if (en) url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  });

  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', event => {
    toggleMenu(!nav.classList.contains('open'));
    if (event.detail === 0 && nav.classList.contains('open')) nav.querySelector('a').focus();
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
  const bar = document.querySelector('.masthead');
  bar.addEventListener('focusout', event => {
    if (!bar.contains(event.relatedTarget)) toggleMenu(false);
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false));
  window.addEventListener('pageshow', () => toggleMenu(false));

  function initHonors() {
    const toggle = document.querySelector('#toggle-honors');
    const list = document.querySelector('#honors-list');
    const extras = [...list.querySelectorAll('li:not([data-featured]), .award-year')]
      .filter(el => !el.querySelector('[data-featured]'));
    function showAll(expanded) {
      toggle.setAttribute('aria-expanded', String(expanded));
      list.classList.toggle('compact', !expanded);
      extras.forEach(el => { el.hidden = !expanded; });
    }
    showAll(false);
    toggle.hidden = false;
    toggle.addEventListener('click', () => showAll(toggle.getAttribute('aria-expanded') !== 'true'));
  }

  function filterList(items, include, counter, noun, unit) {
    let count = 0;
    for (const item of items) {
      item.hidden = !include(item);
      if (!item.hidden) count++;
    }
    document.querySelector(counter).textContent = english()
      ? count + ' ' + noun + (count === 1 ? '' : 's') : count + ' ' + unit;
    return count;
  }

  function initPublications() {
    const papers = [...document.querySelectorAll('#paper-list li')];
    const filters = [...document.querySelectorAll('[data-filter]')];
    const query = document.querySelector('#paper-query');
    const year = document.querySelector('#paper-year');
    const choices = [...document.querySelectorAll('.paper-facets input')];
    const reset = document.querySelector('#clear-papers');
    const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu, '');
    const index = new Map(papers.map(paper => {
      const author = paper.querySelector('p strong');
      const badge = paper.querySelector('.rank');
      // Use the highlighted name and its own asterisk, including in Chinese author lists.
      const roles = [];
      if (author.parentElement.textContent.trimStart().startsWith(author.textContent)) roles.push('first');
      if (author.nextSibling?.textContent.trimStart().startsWith('*')) roles.push('corresponding');
      return [paper, {
        roles,
        grade: badge.dataset.ccf || badge.textContent.replace(/^CCF /, ''),
        areas: paper.dataset.area.split(' '),
        year: paper.querySelector('time').textContent,
        text: normalize([paper.textContent, paper.dataset.alias,
          ...Array.from(paper.querySelectorAll('[data-en]'), el => el.dataset.en)
        ].join(' '))
      }];
    }));
    const years = new Set([...index.values()].map(entry => entry.year));
    [...years].sort().reverse().forEach(value => year.add(new Option(value, value)));
    if (years.has(params.get('year'))) year.value = params.get('year');
    for (const input of choices) {
      input.checked = (params.get(input.name) || '').split(',').includes(input.value);
    }
    let topic = filters.find(b => b.dataset.filter === params.get('topic'))?.dataset.filter || 'all';
    function checked(name) {
      return choices.filter(input => input.name === name && input.checked).map(input => input.value);
    }
    function render(syncUrl = false) {
      const roles = checked('role');
      const grades = checked('ccf');
      if (syncUrl && location.protocol !== 'file:') {
        const url = new URL(location.href);
        const state = { topic: topic === 'all' ? '' : topic, year: year.value, role: roles.join(','), ccf: grades.join(',') };
        for (const [name, value] of Object.entries(state)) {
          if (value) url.searchParams.set(name, value);
          else url.searchParams.delete(name);
        }
        history.replaceState(null, '', url);
      }
      query.placeholder = english() ? 'Title, author or venue' : '题名、作者、会议或期刊';
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === topic)));
      // Keep a CCF grade together so “CCF A” cannot match an A in a title.
      const terms = query.value.trim().replace(/\bccf\s+(a|b|c|t[12])\b/gi, 'ccf$1')
        .split(/\s+/).map(normalize).filter(Boolean);
      const count = filterList(papers, paper => {
        const entry = index.get(paper);
        const selected = topic === 'selected' ? paper.hasAttribute('data-selected') : entry.areas.includes(topic);
        return (topic === 'all' || selected) && (!year.value || year.value === entry.year)
          && (!roles.length || roles.some(role => entry.roles.includes(role)))
          && (!grades.length || grades.includes(entry.grade))
          && terms.every(term => entry.text.includes(term));
      }, '#count', 'publication', '篇');
      reset.hidden = !(query.value || year.value || roles.length || grades.length || topic !== 'all');
      document.querySelector('.no-results').hidden = count !== 0;
    }
    filters.forEach(b => b.addEventListener('click', () => {
      topic = b.dataset.filter;
      render(true);
    }));
    query.addEventListener('input', () => render());
    for (const input of [year, ...choices]) input.addEventListener('change', () => render(true));
    reset.addEventListener('click', () => {
      query.value = '';
      year.value = '';
      choices.forEach(input => { input.checked = false; });
      topic = 'all';
      render(true);
      query.focus({preventScroll: true});
    });
    language.addEventListener('click', () => render());
    window.addEventListener('pageshow', () => render());
    render();
  }
  if (page === 'index') initHonors();
  if (page === 'publications') initPublications();

  const notice = document.querySelector('#notice');
  let noticeTimer;
  document.querySelectorAll('.copy').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const email = button.previousElementSibling;
      try {
        await navigator.clipboard.writeText(email.textContent);
        notice.textContent = english() ? 'Email address copied' : '邮箱地址已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        notice.textContent = english() ? 'Address selected. Copy it manually.' : '已选中邮箱地址，请手动复制';
      }
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => { notice.textContent = ''; }, 2500);
    });
  });
  root.classList.add('ready');
  menu.hidden = false;
  language.hidden = false;
  document.querySelectorAll('.catalog-tools, .paper-summary').forEach(el => { el.hidden = false; });
})();
