const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

const songs = [
  {title:'สถานีเชียงใหม่', subtitle:'Chiang Mai Station', label:'CGM48 Original Stage', photo:'station', video:'BVVsngvVpY0'},
  {title:'Koi Tsunjatta', subtitle:'Let me know!', label:'CGM48 11th Single', photo:'koi', video:'AsYP1WDrhTU'},
  {title:'ได้(ด้าย)ไหม', subtitle:'Dai Mai', label:'CGM48 10th Single', photo:'dai', video:'nWPeawAIMl0'},
  {title:'Hokori no Oka', subtitle:'เนินเขาแห่งความฝัน', label:'CGM48 Album', photo:'hill', video:'gCY5tBmzATk'}
];
const youtube = song => 'https://www.youtube.com/watch?v=' + song.video;
$('#discographyGrid').innerHTML = songs.map(song => `
  <a class="video" href="${youtube(song)}" target="_blank" rel="noopener">
    <span><img src="assets/${song.photo}.webp" alt="" loading="lazy">${icon('play')}</span>
    <b>${song.title}</b><small>${song.subtitle}</small>
  </a>`).join('');

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const postcard = $('.print');
let current = 0;
const pad = n => String(n).padStart(2, '0');
$('#total').textContent = pad(songs.length);
function changeSong(step) {
  current = (current + step + songs.length) % songs.length;
  const song = songs[current];
  $('#edition').textContent = song.label.toUpperCase();
  $('#song').textContent = song.title;
  $('#subtitle').textContent = song.subtitle;
  $('#subtitle').lang = /[ก-๙]/.test(song.subtitle) ? 'th' : 'en';
  $('.print').href = $('.watch').href = youtube(song);
  $('#photo').src = `assets/${song.photo}.webp`;
  $('#photo').alt = `ดู MV ${song.title} บน YouTube`;
  $('#slideNumber').textContent = pad(current + 1);
  $('.track').style.setProperty('--progress', (current + 1) / songs.length * 100 + '%');
  if (!reducedMotion.matches) {
    postcard.animate([
      {opacity:0, translate:`${step * 54}px 10px`, rotate:`${step * 6}deg`},
      {opacity:1, translate:'0 0', rotate:'0deg'}
    ], {duration:480, easing:'cubic-bezier(.16,1,.3,1)'});
    $('.intro').animate([{opacity:.2, translate:'0 8px'}, {opacity:1, translate:'0 0'}], {duration:300});
    $('.stamp').animate([{opacity:0,scale:1.6},{opacity:1,scale:.92},{opacity:1,scale:1}],
      {delay:240, duration:280, fill:'backwards'});
    $('.airmail').getAnimations({subtree:true}).forEach(animation => {
      animation.currentTime = 0;
      animation.play();
    });
  }
}

// Keep a tap on the postcard as a video link, but let a horizontal swipe turn the page.
let touch;
postcard.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
postcard.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  touch = null;
  if (Math.abs(dx) < 44 || Math.abs(dx) < 1.6 * Math.abs(dy)) return;
  if (e.cancelable) e.preventDefault();
  changeSong(dx < 0 ? 1 : -1);
}, {passive:false});

postcard.onpointermove = e => {
  if (reducedMotion.matches || e.pointerType !== 'mouse') return;
  const box = postcard.getBoundingClientRect();
  postcard.style.setProperty('--pitch', (0.5 - (e.clientY-box.top)/box.height)*7 + 'deg');
  postcard.style.setProperty('--yaw', ((e.clientX-box.left)/box.width - 0.5)*8 + 'deg');
};
postcard.onpointerleave = () => {
  postcard.style.removeProperty('--pitch');
  postcard.style.removeProperty('--yaw');
};
$('#prev').onclick = () => changeSong(-1);
$('#next').onclick = () => changeSong(1);
$('.hero').onkeydown = event => {
  if (event.key === 'ArrowRight') changeSong(1);
  if (event.key === 'ArrowLeft') changeSong(-1);
};

function filters(selector, update) {
  const group = $(selector);
  group.onclick = event => {
    const clicked = event.target.closest('[data-filter]');
    if (!clicked) return;
    const previous = group.querySelector('[aria-pressed="true"]');
    if (previous === clicked) return;
    const from = previous?.getBoundingClientRect();
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', button === clicked));
    if (from && !reducedMotion.matches) {
      const to = clicked.getBoundingClientRect();
      if (Math.abs(from.top - to.top) < 4) {
        clicked.style.setProperty('--slide-x', (from.left - to.left) + 'px');
        clicked.style.setProperty('--slide-scale', from.width / to.width);
      } else {
        clicked.style.removeProperty('--slide-x');
        clicked.style.removeProperty('--slide-scale');
      }
    }
    update(clicked.dataset.filter);
  };
}

function expansion(button, expanded, label, count) {
  button.hidden = count <= 0;
  button.setAttribute('aria-expanded', expanded);
  button.innerHTML = (expanded ? 'แสดงน้อยลง' : `ดู${label}ทั้งหมด`) + icon('plus');
}

const events = [
  {day:'25–27', month:'ธ.ค.', title:'BNK48 & CGM48 Santy Factory', venue:'MCC Hall, เดอะมอลล์ บางกะปิ', info:'กิจกรรมคริสต์มาสกับสมาชิก BNK48 และ CGM48 เวลา 10.30–21.00 น.'},
  {day:'19–20', month:'ธ.ค.', title:'Kimi to Doko ka e Ikitai Roadshow', venue:'Paradise Park, กรุงเทพฯ', info:'พบกับ BNK48 และ CGM48 ที่ Royal Park Plaza ชั้น 1 เริ่มเวลา 12.00 น.', type:'release'},
  {day:'12–13', month:'ธ.ค.', title:'สถานีเชียงใหม่ Exhibition Book & Fansign', venue:'Muan More Space, เชียงใหม่', info:'งานเปิดตัวหนังสือภาพสถานีเชียงใหม่และกิจกรรมแจกลายเซ็นกับสมาชิก CGM48'},
  {day:'14', month:'พ.ย.', title:'BNK48 & CGM48 Journey of Dreams', venue:'MCC Hall, เดอะมอลล์ บางกะปิ', info:'คอนเสิร์ตและงานประกาศผล Senbatsu General Election 2026', type:'concert'},
  {day:'04', month:'ก.ค.', title:'Koi Tsunjatta – Let me know! First Live', venue:'MAYA, เชียงใหม่', info:'การแสดงซิงเกิลที่ 11 ครั้งแรกที่ MAYA Lifestyle Shopping Center', type:'release'},
  {day:'29', month:'มี.ค.', title:'Siam-Nippon Summer Fest 2026', venue:'กรุงเทพฯ', info:'ประกาศรายชื่อสมาชิกเซ็มบัตสึซิงเกิลที่ 11', type:'release'}
];

let eventFilter = 'all';
let allEvents = false;
function renderSchedule() {
  const list = events.filter(item => eventFilter === 'all' || item.type === eventFilter ||
    (eventFilter === 'dec' && item.month === 'ธ.ค.'));
  $('#scheduleList').innerHTML = list.slice(0, allEvents ? list.length : 3).map(item => `
    <details>
      <summary>
        <span class="date"><b>${item.day}</b><span>${item.month} <small>2026</small></span></span>
        <strong>${item.title}</strong>
        <span class="venue">${icon('pin')}${item.venue}</span>${icon('plus')}
      </summary>
      <p>${item.info}${item.type === 'concert' ? '<a class="demo-link" href="tickets.html?show=dreams">ลองเลือกที่นั่งรอบจำลอง →</a>' : ''}</p>
    </details>`).join('');
  expansion($('#moreEvents'), allEvents, 'ตารางงาน', list.length - 3);
}
filters('#scheduleFilters', value => {
  eventFilter = value;
  allEvents = false;
  renderSchedule();
});
$('#moreEvents').onclick = () => {
  allEvents = !allEvents;
  renderSchedule();
  if (!allEvents) $('#schedule').scrollIntoView();
};
renderSchedule();

$('#showList').innerHTML = concerts.map(show => `
  <a class="show-ticket" href="tickets.html?show=${show.id}">
    <img src="assets/${show.image}.webp" alt="">
    <div>
      <small>รอบจำลอง · ${show.city}</small>
      <h3>${show.name}</h3>
      <span>${show.date} · ${show.times.join(' / ')}</span>
    </div>
    <b>เลือกที่นั่ง ${icon('arrow')}</b>
  </a>`).join('');

// Nickname, Thai nickname, full name, generation, team, position
const members = [
  ['Jingjing','จิงจิง','Aranya Kaewmalai',2,'Team C','กัปตัน Team C'],
  ['Lookked','ลูกเกด','Pimlapas Suwannoi',2,'Team C','กัปตันวง CGM48'],
  ['Nana','นานา','Penpichaya Boonsaner',2,'Team C','รองกัปตันวง CGM48'],
  ['Ginna','จีนน่า','Munchupa Moonklang',2,'Team C'],
  ['Kwan','ขวัญ','Thidatip Jiraphan',3,'Team C'],
  ['Lingling','หลิงหลิง','Sirathreethip Panachanapat',3,'Team C'],
  ['Ploen','เพลิน','Panalee Aksornvanich',3,'Team C'],
  ['Prae','แพร','Nattapond Pinyoying',3,'Team C','รองกัปตัน Team C'],
  ['Else','เอลฟ์','Ananya Kusolkrong',4,'Team C'],
  ['Nisha','นิชา','Nutthanisha Supapong',4,'Team C'],
  ['Emma','เอมม่า','Sasicha Wongwatanaanan',2,'Trainee'],
  ['Hongyok','หงษ์หยก','Hongyok Khuanpradit',4,'Trainee'],
  ['Praifa','ปลายฟ้า','Kawintra Keereesattayakul',4,'Trainee'],
  ['Satangpound','สตางค์ปอนด์','Matatsinee Aowtrakul',4,'Trainee'],
  ['Shenae','ชีเน่','Pawarisa Singphet',4,'Trainee'],
  ['Valentine','วาเลนไทน์','Ranchana Keereesattayakul',4,'Trainee'],
  ['Chifa','ชิฟา','Jinnipa Jongpum',5,'Trainee'],
  ['Lewlew','หลิวหลิว','Nutnicha Lertkiattikun',5,'Trainee'],
  ['Namphet','น้ำเพชร','Phetphailin Makmee',5,'Trainee'],
  ['Punpon','ปันผล','Patcharasron Kengtangdee',5,'Trainee'],
  ['Tara','ธารา','Tara Kokeatimanon',5,'Trainee']
].map(([name, thai, fullName, gen, team, role]) =>
  ({name, thai, fullName, gen, team, role, id:name.toLowerCase()}));

let memberFilter = 'all';
let allMembers = false;
const memberSearch = $('#memberSearch');
const memberGrid = $('#membersGrid');
let leaving;
let resizing;
function renderMembers(enter = false) {
  leaving?.cancel();
  leaving = null;
  const oldHeight = memberGrid.getBoundingClientRect().height;
  resizing?.cancel();
  const query = memberSearch.value.trim().toLowerCase();
  const list = members.filter(m =>
    ['all', m.team, String(m.gen)].includes(memberFilter) &&
    [m.name, m.thai, m.fullName, m.role].join(' ').toLowerCase().includes(query)
  );
  const limit = query || memberFilter !== 'all' ? list.length : 12;
  $('#membersCount').textContent = list.length + ' คน';
  $('#membersGrid').innerHTML = list.slice(0, allMembers ? list.length : limit).map(m => `
    <button class="member-card" data-member="${m.id}" aria-haspopup="dialog">
      <img src="assets/${m.id}.webp" alt="" loading="lazy">
      <b>${m.name}</b><small>${m.team} · รุ่น ${m.gen}</small>
    </button>`).join('') || '<p class="empty">ไม่พบสมาชิก ลองเปลี่ยนชื่อหรือตัวกรอง</p>';
  expansion($('#moreMembers'), allMembers, 'สมาชิก', list.length - limit);
  if (!enter || reducedMotion.matches) return;

  const height = memberGrid.getBoundingClientRect().height;
  const ease = 'cubic-bezier(.22,1,.36,1)';
  if (height !== oldHeight) {
    resizing = memberGrid.animate([
      {height:oldHeight + 'px',overflow:'clip'},
      {height:height + 'px',overflow:'clip'}
    ], {duration:440,easing:ease});
  }
  const columns = getComputedStyle(memberGrid).gridTemplateColumns.split(' ').length;
  [...memberGrid.children].forEach((card, i) => {
    const row = Math.floor(i / columns);
    const delay = Math.min(210, row * 82 + (i % columns) * 32);
    card.animate([
      {opacity:0,transform:'translateY(46px) scale(.975)',filter:'blur(9px)'},
      {opacity:1,transform:'none',filter:'blur(0px)'}
    ], {duration:520,delay,easing:ease,fill:'backwards'});
  });
}
filters('#memberFilters', value => {
  memberFilter = value;
  allMembers = false;
  if (reducedMotion.matches || !memberGrid.animate) return renderMembers();
  // A burst of clicks shares one exit and renders only the last requested team.
  if (leaving) return;
  leaving = memberGrid.animate([
    {opacity:1,transform:'none'},
    {opacity:0,transform:'translateY(-10px)'}
  ], {duration:130,easing:'ease-in',fill:'forwards'});
  const exit = leaving;
  exit.onfinish = () => {
    if (leaving === exit) renderMembers(true);
  };
});
memberSearch.oninput = () => renderMembers();
$('#moreMembers').onclick = () => {
  allMembers = !allMembers;
  renderMembers();
  if (!allMembers) $('#members').scrollIntoView();
};
renderMembers();

const dialog = $('#memberModal');
let selected;
memberGrid.onclick = event => {
  if (leaving) return;
  const card = event.target.closest('[data-member]');
  if (!card) return;
  selected = members.find(m => m.id === card.dataset.member);
  $('#modalPhoto').src = card.querySelector('img').src;
  $('#modalRole').textContent = [selected.team, 'รุ่น ' + selected.gen, selected.role].filter(Boolean).join(' · ');
  $('#modalMemberName').textContent = selected.name;
  $('#modalFullName').textContent = selected.thai + ' · ' + selected.fullName;
  $('#memberPage').href = 'https://cgm48official.com/members/' + selected.id;
  dialog.showModal();
};
$('#modalClose').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};

const form = $('#bookingForm');
const result = $('#bookingSuccess');
const preferred = $('#preferredMembers');
const panel = $('#bookingPanel');
function setBooking(open) {
  panel.hidden = !open;
  document.querySelectorAll('[aria-controls="bookingPanel"]').forEach(control => {
    control.setAttribute('aria-expanded', open);
  });
}
$('#bookingToggle').onclick = () => {
  setBooking(panel.hidden);
  if (!panel.hidden) $('#booking').scrollIntoView();
};
$('.contact').onclick = () => {
  setBooking(true);
  $('#bookingToggle').focus({preventScroll:true});
};
function editBrief() {
  setBooking(true);
  result.hidden = true;
  form.hidden = false;
  $('#copyStatus').textContent = '';
  $('#orgName').focus({preventScroll:true});
  form.scrollIntoView({block:'nearest'});
}
$('#resetBriefBtn').onclick = editBrief;
$('#bookThisMemberBtn').onclick = () => {
  const names = preferred.value.split(',').map(name => name.trim()).filter(Boolean);
  if (!names.some(name => name.toLowerCase() === selected.id)) names.push(selected.name);
  preferred.value = names.join(', ');
  dialog.close();
  editBrief();
  location.hash = 'booking';
  $('#booking').scrollIntoView();
};
const presets = document.querySelectorAll('[data-preset]');
function reflectType() {
  presets.forEach(button => button.setAttribute('aria-pressed', button.dataset.preset === $('#jobType').value));
}
$('#jobType').onchange = reflectType;
presets.forEach(button => {
  button.onclick = () => {
    $('#jobType').value = button.dataset.preset;
    reflectType();
    editBrief();
  };
});
reflectType();

const brief = $('#briefSummaryText');
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  brief.textContent = [
    'สอบถามคิวงาน CGM48',
    'ผู้ติดต่อ / บริษัท: ' + data.get('orgName').trim(),
    'อีเมล / LINE: ' + data.get('contactEmail').trim(),
    'เบอร์โทร: ' + data.get('contactPhone').trim(),
    'ประเภทงาน: ' + data.get('jobType'),
    'งบประมาณ: ' + data.get('budgetRange'),
    'สมาชิกที่สนใจ: ' + (preferred.value.trim() || 'ให้ทีมงานแนะนำ'),
    'รายละเอียดงาน: ' + (data.get('briefDetail').trim() || 'ยังไม่ระบุ')
  ].join('\n');
  form.hidden = true;
  result.hidden = false;
  result.querySelector('h3').focus({preventScroll:true});
  result.scrollIntoView({block:'nearest'});
};
$('#copyBriefBtn').onclick = async () => {
  try {
    await navigator.clipboard.writeText(brief.textContent);
    $('#copyStatus').textContent = 'คัดลอกแล้ว นำไปวางในข้อความถึงทีมงานได้เลย';
  } catch {
    window.getSelection().selectAllChildren(brief);
    $('#copyStatus').textContent = 'เลือกข้อความไว้แล้ว กรุณากดคัดลอกบนอุปกรณ์ของคุณ';
  }
};

const toggle = $('#menuToggle');
const nav = $('#siteNav');
function menu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
}
toggle.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
function highlight() {
  const active = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    ? '#channels'
    : ['#booking','#discography','#members','#tickets','#schedule','#news'].find(id => $(id).getBoundingClientRect().top <= $('header').offsetHeight + 50) || '#top';
  for (const link of links) {
    if (link.hash === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

// Play each entrance once. Content stays visible if motion or observation is unavailable.
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    let stagger = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reducedMotion.matches || entry.target.contains(document.activeElement)) continue;
      entry.target.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],
        {duration:440,delay:Math.min(stagger++ * 45,180),fill:'backwards',easing:'cubic-bezier(.2,.7,.3,1)'});
    }
  }, {rootMargin:'0px 0px -16px'});
  document.querySelectorAll('.heading,.member-card,.video,.show-ticket,#scheduleList,#newsList').forEach(el => observer.observe(el));
}



