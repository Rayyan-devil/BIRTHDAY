// Shared app logic: theme, reveal, personalisation, countdown, link generator, share.
(function () {
  const q = new URLSearchParams(location.search);
  const name = q.get('name'), msg = q.get('msg'), photo = q.get('photo'), date = q.get('date');
  const $ = id => document.getElementById(id);

  if (name) {
    if ($('heroName')) $('heroName').textContent = 'to ' + name + ' 🎉';
    document.title = document.title.replace(/^(Happy Birthday|Sorry|Congratulations)/, '$1 ' + name);
    if ($('footName')) $('footName').textContent += ', ' + name;
  }
  if (msg) {
    if ($('wishMsg')) $('wishMsg').textContent = msg;
    if ($('heroMsg')) $('heroMsg').textContent = msg;
  }
  if (photo && $('photo')) { $('photo').src = photo; $('photo').style.display = 'block'; }

  const mq = $('mq');
  if (mq) {
    const words = (mq.dataset.words || 'Happy Birthday ✦ Make a Wish ✦ Eat Cake ✦ Shine Bright ✦ ').repeat(4);
    mq.innerHTML = (words + words).replaceAll('✦', '<i>✦</i>');
  }

  // Countdown + age
  if ($('countdown')) {
    const tick = () => {
      const now = new Date(); let target;
      if (date) {
        const d = new Date(date + 'T00:00:00');
        target = new Date(now.getFullYear(), d.getMonth(), d.getDate());
        if (target <= now) target.setFullYear(now.getFullYear() + 1);
        const age = now.getFullYear() - d.getFullYear();
        if ($('statAge') && age > 0 && age < 130) $('statAge').textContent = age;
      } else {
        target = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
      }
      let s = Math.floor((target - now) / 1000);
      const dd = Math.floor(s / 86400); s %= 86400;
      const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      $('countdown').textContent = dd + 'd : ' + String(hh).padStart(2,'0') + 'h : ' +
        String(mm).padStart(2,'0') + 'm : ' + String(ss).padStart(2,'0') + 's';
    };
    tick(); setInterval(tick, 1000);
  }

  // Scroll reveal
  const io = new IntersectionObserver(
    es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Theme (saved)
  const themeBtn = $('themeBtn');
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.dataset.theme = saved;
  const syncBtn = () => { if (themeBtn) themeBtn.textContent =
    document.documentElement.dataset.theme === 'light' ? 'Dark mode' : 'Light mode'; };
  syncBtn();
  if (themeBtn) themeBtn.onclick = () => {
    const h = document.documentElement;
    h.dataset.theme = h.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', h.dataset.theme); syncBtn();
  };

  // Celebrate button + cake
  const celeb = $('celebrateBtn');
  if (celeb) celeb.onclick = () => {
    burst(260); balloons();
    if (window.setMusic && !musicPlaying()) setMusic(true);
  };
  const cake = document.querySelector('.cake');
  if (cake) cake.onclick = () => { burst(220); balloons(); };

  // Share
  const share = $('shareBtn');
  if (share) share.onclick = async () => {
    const data = {title: document.title, text: 'A wish for you 🎂', url: location.href};
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { await navigator.clipboard.writeText(location.href); alert('Link copied!'); }
  };

  // Link generator (works on birthday / sorry / achievement pages)
  const maker = $('maker');
  if (maker) maker.onsubmit = e => {
    e.preventDefault();
    const p = new URLSearchParams();
    const n = $('fName').value.trim(); if (n) p.set('name', n);
    const m = $('fMsg') && $('fMsg').value.trim(); if (m) p.set('msg', m);
    const ph = $('fPhoto') && $('fPhoto').value.trim(); if (ph) p.set('photo', ph);
    const d = $('fDate') && $('fDate').value; if (d) p.set('date', d);
    $('outLink').value = location.origin + location.pathname + '?' + p.toString();
    $('linkBox').style.display = 'flex';
    burst(120);
  };
  const copy = $('copyBtn');
  if (copy) copy.onclick = async () => {
    await navigator.clipboard.writeText($('outLink').value);
    copy.textContent = 'Copied ✓';
    setTimeout(() => copy.textContent = 'Copy', 1800);
  };

  // Sorry page: runaway "No" button
  const no = $('noBtn');
  if (no) {
    const run = () => {
      no.style.transform = 'translate(' + (Math.random()*220-110) + 'px,' + (Math.random()*120-60) + 'px)';
    };
    no.addEventListener('mouseenter', run);
    no.addEventListener('click', run);
  }
  const yes = $('yesBtn');
  if (yes) yes.onclick = () => {
    $('wishMsg').textContent = 'Thank you for forgiving me ❤️ You are the best.';
    burst(260); balloons();
  };

  setTimeout(() => window.burst && burst(90), 600);
})();
