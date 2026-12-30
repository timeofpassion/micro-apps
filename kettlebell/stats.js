// 미니앱 전용 GA4. 개발 서버와 미리보기에서는 외부로 보내지 않는다.
(() => {
  const id = 'G-E7VF7ND3B3';
  const toggle = document.getElementById('statsToggle');
  const key = 'micro-apps:stats-off';
  const disabled = 'ga-disable-' + id;
  const live = location.origin === 'https://timeofpassion.github.io' &&
    location.pathname.startsWith('/micro-apps/');
  let off = false;
  try { off = localStorage.getItem(key) === '1'; } catch {}
  const paint = () => { toggle.textContent = off ? '방문 통계 켜기' : '방문 통계 끄기'; };
  function gtag() { window.dataLayer.push(arguments); }
  let started = false;
  function setup() {
    window[disabled] = off;
    paint();
    if (off || !live || started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    const js = document.createElement('script');
    js.async = true;
    js.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    gtag('js', new Date());
    const clean = new URL(location.origin + location.pathname);
    const params = new URLSearchParams(location.search);
    for (const k of ['utm_source','utm_medium','utm_campaign']) {
      const value = params.get(k);
      if (value && /^(youtube|shorts|qr|profile|kb01|kakao|share_sheet|copy|share)$/.test(value))
        clean.searchParams.set(k, value);
    }
    gtag('config', id, {
      page_location: clean.href, cookie_path: '/micro-apps/', cookie_domain: 'none',
      cookie_prefix: 'microapps', allow_google_signals: false, allow_ad_personalization_signals: false
    });
    document.head.append(js);
  }
  toggle.addEventListener('click', () => {
    off = !off;
    try { localStorage.setItem(key, off ? '1' : '0'); } catch {}
    setup();
  });
  window.microStats = name => {
    if (started && !off) gtag('event', name, { send_to: id });
  };
  setup();
})();
