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

  // Preserve the Chinese text in the HTML so the site also works without JS.
  const originalTitle = document.title;
  const translations = [...document.querySelectorAll('[data-en], [data-label]')].map(el => ({
    el, text: el.textContent, label: el.getAttribute('aria-label')
  }));
  function setLanguage(en) {
    root.lang = en ? 'en' : 'zh-CN';
    document.title = en ? 'Ming Fan | Xi’an Jiaotong University' : originalTitle;
    for (const {el, text, label} of translations) {
      if (el.dataset.en) el.textContent = en ? el.dataset.en : text;
      if (label) el.setAttribute('aria-label', en ? el.dataset.label : label);
    }
  }
  setLanguage(new URLSearchParams(location.search).get('lang') === 'en');
  language.addEventListener('click', () => {
    const en = root.lang !== 'en';
    setLanguage(en);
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
  matchMedia('(max-width: 940px)').addEventListener('change', () => toggleMenu(false));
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

  function filterBy(topic) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === topic)));
    let count = 0;
    for (const paper of papers) {
      paper.hidden = topic !== 'all' && paper.dataset.area !== topic;
      if (!paper.hidden) count++;
    }
    document.querySelector('#count').textContent = root.lang === 'en' ? count + ' papers' : '共 ' + count + ' 篇论文';
    highlight();
  }
  filters.forEach(button => button.addEventListener('click', () => filterBy(button.dataset.filter)));
  document.querySelectorAll('[data-topic]').forEach(link => {
    link.addEventListener('click', () => filterBy(link.dataset.topic));
  });
  nav.querySelector('[href="#publications"]').addEventListener('click', () => filterBy('all'));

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
  document.querySelector('.filters').hidden = false;
  highlight();
})();
