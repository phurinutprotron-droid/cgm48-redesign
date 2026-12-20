(() => {
  const announcements = stories.filter(s => s.slug !== 'about').map(s => ({...s,href:'story.html?post='+s.slug}));
  const fallback = [
    ['yy9ba26_WUg','2026-12-20','Ploen CGM48 | Umbrella Challenge'],
    ['VhHCugvEeAc','2026-12-19','Nana CGM48 | Umbrella Challenge'],
    ['bWJjJoZ8Lpo','2026-12-19','สถานีเชียงใหม่ – Chiang Mai Station ตอนที่ 7'],
    ['saDGaVZ0Qbk','2026-12-18','Jingjing CGM48 | Umbrella Challenge']
  ].map(([id,date,title]) => ({id,date,title,short:true}));

  const channel = 'UCxk6_F4aXUG6EkVvjFj0Ryg';
  const feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + channel;
  const list = $('#newsList');
  const more = $('#moreNews');
  const formatDate = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Bangkok'});
  let videos = fallback;
  let category = 'all';
  let expanded = false;

  function newsLink(item) {
    const link = document.createElement('a');
    link.className = 'news-row';
    link.href = item.id ? 'https://www.youtube.com/watch?v=' + item.id : item.href;
    if (link.origin !== location.origin) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.innerHTML = `<span class="news-art"><img alt="" loading="lazy"></span>
      <span class="news-copy"><span class="news-meta"><time></time><b></b></span><strong></strong></span>${icon('arrow')}`;
    const image = link.querySelector('img');
    if (item.short) image.className = 'short';
    image.onerror = () => {
      image.onerror = null;
      image.className = '';
      image.src = 'assets/chiang-mai.webp';
    };
    image.src = item.image || `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
    if (item.id) image.after(document.createRange().createContextualFragment(icon('play')));
    const time = link.querySelector('time');
    time.dateTime = item.date;
    time.textContent = formatDate.format(new Date(item.date));
    link.querySelector('b').textContent = item.label || (item.short ? 'YouTube Shorts' : 'YouTube');
    link.querySelector('strong').textContent = item.title;
    return link;
  }

  function render() {
    window.officialVideos = videos;
    const items = [...videos, ...announcements]
      .filter(item => category === 'all' || category === (item.id ? 'video' : 'update'))
      .sort((a,b) => Date.parse(b.date) - Date.parse(a.date));
    list.replaceChildren(...items.slice(0, expanded ? items.length : 3).map(newsLink));
    expansion(more, expanded, 'ข่าว', items.length - 3);
  }
  filters('#newsFilters', value => {
    category = value;
    expanded = false;
    render();
  });
  more.onclick = () => {
    expanded = !expanded;
    render();
    if (!expanded) $('#news').scrollIntoView();
  };
  render();

  async function refreshVideos() {
    const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feed),
      {signal:AbortSignal.timeout(8000),referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const data = await response.json();
    if (data.status !== 'ok' || data.feed?.url !== feed) return;
    const fresh = [];
    for (const item of data.items) {
      const id = /^yt:video:([\w-]{11})$/.exec(item.guid)?.[1];
      const date = String(item.pubDate).replace(' ', 'T') + 'Z';
      if (!id || !Number.isFinite(Date.parse(date)) || typeof item.title !== 'string') continue;
      const title = item.title.replace(/\s*\|?\s+#CGM48_สถานีเชียงใหม่.*$/u, '').trim() || item.title;
      fresh.push({id,date,title,short:String(item.link).includes('/shorts/')});
    }
    if (!fresh.length || Date.parse(fresh[0].date) < Date.parse(fallback[0].date)) return;
    videos = fresh;
    window.officialVideos = fresh;
    if ($('#oshi').open) renderSaved();
    if (category !== 'update' && !list.contains(document.activeElement)) render();
  }
  refreshVideos().catch(() => { /* Keep the bundled headlines when the feed is unavailable. */ });
})();
