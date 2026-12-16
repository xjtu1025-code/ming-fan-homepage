(() => {
  'use strict';
  // Legacy links may be on their way to another page.
  if (!document.documentElement.classList.contains('ready')) return;

  const find = selector => document.querySelector(selector);
  const entry = find('#visitors');
  const dialog = find('#visitor-dialog');
  const small = entry.querySelector('canvas');
  const large = dialog.querySelector('canvas');
  const list = find('#regions');
  const off = find('#visits-off');
  const lang = () => document.documentElement.lang;
  const text = (zh, en) => lang() === 'en' ? en : zh;
  const fmt = n => n.toLocaleString(lang());
  const live = location.origin === 'https://xjtu1025-code.github.io' &&
    /^\/ming-fan-homepage\/(index\.html)?$/.test(location.pathname);
  const preference = 'ming-fan-homepage:visits-off';
  const protectedMode = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const earth = typeof visitorEarth === 'undefined' ? null : visitorEarth;
  let state = 'loading';
  let total = 0, countries = [], points = [];
  let center = [28, 108], angle = center;
  let selected = '';
  let started = false;
  let changed = false;
  let request;
  let pixel;

  // Natural Earth coastlines, 4 cells per degree. Each unsigned varint is
  // the distance to the next coastline crossing in a west-to-east scan.
  function decodeLand(source) {
    const data = atob(source);
    const mask = new Uint8Array(1440 * 720);
    let index = 0, delta = 0, shift = 0, land = false;
    for (let i = 0; i < data.length; i++) {
      const byte = data.charCodeAt(i);
      delta |= (byte & 127) << shift;
      if (byte & 128) { shift += 7; continue; }
      if (land) mask.fill(1, index, index + delta);
      index += delta;
      land = !land;
      delta = shift = 0;
    }
    return mask;
  }
  const land = earth && decodeLand(earth.land);
  const rad = Math.PI / 180;
  const clamp = (x, min, max) => Math.max(min, Math.min(max, x));

  // Orthographic projection. Use the same rotation for the land and the pins.
  function draw(canvas, [lat, lon], moving = false) {
    const ctx = canvas.getContext('2d');
    if (!ctx || !land) return;
    const mini = canvas === small;
    const size = mini ? 180 : moving ? 300 : 580;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const frame = ctx.createImageData(size, size);
    const half = size / 2, r = half - 2;
    const sin = Math.sin(lat * rad), cos = Math.cos(lat * rad);
    for (let y = 0; y < size; y++) {
      const north = (half - y - .5) / r;
      for (let x = 0; x < size; x++) {
        const east = (x + .5 - half) / r;
        const depth = 1 - east * east - north * north;
        if (depth < 0) continue;
        const front = Math.sqrt(depth);
        const phi = Math.asin(clamp(north * cos + front * sin, -1, 1)) / rad;
        const lambda = lon + Math.atan2(east, front * cos - north * sin) / rad;
        const i = Math.min(719, Math.floor(4 * (90 - phi))) * 1440 + Math.floor(4 * ((lambda + 540) % 360));
        const solid = land[i];
        const light = .54 + .30 * front + .19 * north - .14 * east;
        const grid = !mini && (Math.abs(phi / 20 - Math.round(phi / 20)) < .007 ||
          Math.abs(lambda / 30 - Math.round(lambda / 30)) < .005);
        const shine = 32 * Math.pow(front, 3) + (grid ? 17 : 0);
        const p = (y * size + x) * 4;
        frame.data[p] = (solid ? 229 : 73) * light + shine;
        frame.data[p + 1] = (solid ? 215 : 136) * light + shine;
        frame.data[p + 2] = (solid ? 181 : 156) * light + shine;
        frame.data[p + 3] = Math.min(255, depth * r * 128);
      }
    }
    ctx.putImageData(frame, 0, 0);
    function pin([a, b, count]) {
      const d = (b - lon) * rad;
      const h = Math.sin(a * rad), v = Math.cos(a * rad);
      if (sin * h + cos * v * Math.cos(d) <= 0) return;
      const x = half + r * v * Math.sin(d);
      const y = half - r * (cos * h - sin * v * Math.cos(d));
      const radius = (mini ? 8 : 6 * size / 580) * (1 + Math.min(.5, Math.log2(count) / 16));
      ctx.beginPath();
      ctx.arc(x, y, radius * 1.9, 0, Math.PI * 2);
      ctx.fillStyle = '#bc311e47';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#c83521';
      ctx.fill();
      ctx.lineWidth = radius * .32;
      ctx.strokeStyle = '#fffdf6';
      ctx.stroke();
    }
    points.forEach(pin);
  }

  function render() {
    const ready = state === 'ready';
    const status = {
      loading: '…', offline: text('离线预览', 'Offline'),
      unavailable: text('暂不可用', 'Unavailable'), disabled: text('已关闭', 'Off')
    }[state];
    find('#view-count').classList.toggle('pending', !ready);
    find('#view-count').textContent = ready ? fmt(total) : status;
    find('#view-unit').hidden = !ready || lang() === 'en';
    const n = countries.length;
    find('#visitor-summary').textContent = ready
      ? text('首页累计访问 ' + fmt(total) + ' 次 · ' + n + ' 个国家和地区',
             'Home page views: ' + fmt(total) + ' · ' + (n === 1 ? '1 country or region' : n + ' countries and regions'))
      : text('首页访问统计', 'Home page views') + ' · ' + status;
    find('#empty-region').hidden = n > 0;
    find('#visitor-pref').textContent = protectedMode
      ? text('已按浏览器隐私偏好停用统计。', 'Statistics are off under your browser privacy settings.')
      : changed ? text('设置已保存，下次打开首页生效。', 'Saved for future page loads.') : '';
    const names = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames([lang()], {type: 'region'}) : null;
    list.replaceChildren();
    for (const [code, count] of countries) {
      const row = document.createElement('li');
      const button = document.createElement('button');
      const label = document.createElement('span');
      const value = document.createElement('b');
      label.textContent = names?.of(code) || code;
      value.textContent = fmt(count);
      button.append(label, value);
      button.disabled = !earth?.centers[code];
      button.setAttribute('aria-pressed', String(selected === code));
      button.addEventListener('click', () => {
        list.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
        selected = code;
        button.setAttribute('aria-pressed', 'true');
        angle = earth.centers[code];
        draw(large, angle);
      });
      row.append(button);
      list.append(row);
    }
  }

  // Only read aggregated globe data for this counter, never individual IPs.
  async function readTotals() {
    if (off.checked) return;
    request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 10000);
    try {
      const response = await fetch('https://www.stats4u.net/?action=globedata&s4uid=6209446113', {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: request.signal
      });
      if (!response.ok) throw new Error('Statistics unavailable');
      const data = await response.json();
      if (!Number.isSafeInteger(data.t) || data.t < 0) throw new Error('Invalid statistics');
      if (off.checked) return;
      total = data.t;
      countries = Object.entries(data.c || {}).map(([code, values]) => [code.toUpperCase(), values?.[0]])
        .filter(([code, n]) => /^[A-Z]{2}$/.test(code) && code !== 'ZZ' && Number.isSafeInteger(n) && n > 0)
        .sort((a, b) => b[1] - a[1]);
      points = (Array.isArray(data.p) ? data.p : []).filter(p => Array.isArray(p) && Number.isFinite(p[0]) && Math.abs(p[0]) <= 90 &&
        Number.isFinite(p[1]) && Math.abs(p[1]) <= 180 && Number.isSafeInteger(p[2]) && p[2] > 0);
      if (!points.length && earth) {
        points = countries.filter(([code]) => earth.centers[code]).map(([code, n]) => [...earth.centers[code], n]);
      }
      points.sort((a, b) => b[2] - a[2]);
      if (points.length) center = points[0].slice(0, 2);
      state = 'ready';
    } catch {
      state = off.checked ? 'disabled' : 'unavailable';
    } finally {
      clearTimeout(timeout);
      render();
      draw(small, center);
      if (dialog.open) {
        angle = center;
        draw(large, angle);
      }
    }
  }

  // Record one page view per production document, not per interaction.
  function start() {
    if (started || off.checked || !live) return;
    started = true;
    pixel = new Image();
    pixel.referrerPolicy = 'origin';
    const timeout = setTimeout(done, 6500);
    function done() {
      clearTimeout(timeout);
      pixel.onload = pixel.onerror = null;
      readTotals();
    }
    pixel.onload = pixel.onerror = done;
    pixel.src = find('#counter-image').content.querySelector('img').getAttribute('src');
  }

  let drag, frame;
  function rotate(lat, lon, moving) {
    angle = [clamp(lat, -90, 90), ((lon % 360 + 540) % 360) - 180];
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(large, angle, moving));
  }
  large.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    large.setPointerCapture(event.pointerId);
    drag = {x: event.clientX, y: event.clientY, start: angle, id: event.pointerId};
  });
  large.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const k = 150 / large.clientWidth;
    rotate(drag.start[0] + k * (event.clientY - drag.y), drag.start[1] - k * (event.clientX - drag.x), true);
  });
  large.addEventListener('lostpointercapture', () => {
    drag = null;
    rotate(...angle, false);
  });
  large.addEventListener('keydown', event => {
    const delta = {ArrowUp: [15, 0], ArrowDown: [-15, 0], ArrowRight: [0, 20], ArrowLeft: [0, -20]}[event.key];
    if (!delta) return;
    event.preventDefault();
    rotate(angle[0] + delta[0], angle[1] + delta[1], false);
  });
  entry.addEventListener('click', () => {
    selected = '';
    list.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
    dialog.showModal();
    angle = center;
    draw(large, angle);
  });
  find('#language').addEventListener('click', render);
  try { off.checked = localStorage.getItem(preference) === '1'; } catch { /* Storage may be blocked. */ }
  if (protectedMode) off.checked = off.disabled = true;
  off.addEventListener('change', () => {
    try {
      if (off.checked) localStorage.setItem(preference, '1');
      else localStorage.removeItem(preference);
      changed = true;
      if (off.checked) request?.abort();
      render();
    } catch {
      off.checked = !off.checked;
      find('#visitor-pref').textContent = text('浏览器未允许保存设置。', 'Your browser blocked this setting.');
    }
  });
  if (off.checked) state = 'disabled';
  else if (!live) state = 'offline';
  entry.hidden = false;
  render();
  draw(small, center);
  if (document.prerendering) document.addEventListener('prerenderingchange', start, {once: true});
  else start();
})();
