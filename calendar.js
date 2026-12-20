const events = [
  {
    "start": "2026-12-25",
    "end": "2026-12-27",
    "title": "BNK48 & CGM48 Santy Factory",
    "venue": "MCC Hall, เดอะมอลล์ บางกะปิ",
    "info": "กิจกรรมคริสต์มาสกับสมาชิก BNK48 และ CGM48 เวลา 10.30–21.00 น."
  },
  {
    "start": "2026-12-19",
    "end": "2026-12-20",
    "title": "Kimi to Doko ka e Ikitai Roadshow",
    "venue": "Paradise Park, กรุงเทพฯ",
    "info": "พบกับ BNK48 และ CGM48 ที่ Royal Park Plaza ชั้น 1 เริ่มเวลา 12.00 น.",
    "type": "release"
  },
  {
    "start": "2026-12-12",
    "end": "2026-12-13",
    "title": "สถานีเชียงใหม่ Exhibition Book & Fansign",
    "venue": "Muan More Space, เชียงใหม่",
    "info": "งานเปิดตัวหนังสือภาพสถานีเชียงใหม่และกิจกรรมแจกลายเซ็นกับสมาชิก CGM48"
  },
  {
    "start": "2026-11-14",
    "end": "2026-11-14",
    "title": "BNK48 & CGM48 Journey of Dreams",
    "venue": "MCC Hall, เดอะมอลล์ บางกะปิ",
    "info": "คอนเสิร์ตและงานประกาศผล Senbatsu General Election 2026",
    "type": "concert"
  },
  {
    "start": "2026-07-04",
    "end": "2026-07-04",
    "title": "Koi Tsunjatta – Let me know! First Live",
    "venue": "MAYA, เชียงใหม่",
    "info": "การแสดงซิงเกิลที่ 11 ครั้งแรกที่ MAYA Lifestyle Shopping Center",
    "type": "release"
  },
  {
    "start": "2026-03-29",
    "end": "2026-03-29",
    "title": "Siam-Nippon Summer Fest 2026",
    "venue": "กรุงเทพฯ",
    "info": "ประกาศรายชื่อสมาชิกเซ็มบัตสึซิงเกิลที่ 11",
    "type": "release"
  },
  {
    "start": "2026-12-05",
    "end": "2026-12-13",
    "title": "CGM48 The Original Stage",
    "venue": "Chiang Mai Design Week",
    "info": "นิทรรศการเบื้องหลังดนตรี เครื่องแต่งกาย และท่าเต้นของสถานีเชียงใหม่",
    "post": "exhibition"
  }
];

const bangkok = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok'});
let nowDay = bangkok.format(new Date());
let month = nowDay.slice(0,7), filterBy = 'next', picked = '';
const thaiDate = (iso,options) => new Date(iso+'T12:00:00').toLocaleDateString('th-TH-u-ca-gregory',options);
const birthdayLabel = id => thaiDate('2000-'+birthdays[id],{day:'numeric',month:'long'});
const shortDay = day => thaiDate(day,{day:'numeric',month:'short'});
function birthdayRows(year){
  return members.map(m=>{
    const start = year+'-'+birthdays[m.id];
    return {start,end:start,id:m.id,title:'วันเกิด '+m.name};
  });
}
const onDate = (e,d) => e.start<=d && e.end>=d;
function renderPlan(){
  const year = +month.slice(0,4), num = +month.slice(5);
  const monthTitle = thaiDate(month+'-01',{month:'long',year:'numeric'});
  $('#monthName').textContent = monthTitle;
  const rows = [...events,...birthdayRows(year)];
  let grid = ['อา','จ','อ','พ','พฤ','ศ','ส'].map(d=>`<span>${d}</span>`).join('');
  for(let i=1;i<=new Date(year,num,0).getDate();i++){
    const d = month+'-'+pad(i);
    const hasEvent = events.some(e=>onDate(e,d));
    const hasBirth = rows.some(e=>e.id && e.start===d);
    const label = i+' '+monthTitle+(hasEvent?' มีกิจกรรม':'')+(hasBirth?' มีวันเกิด':'');
    grid += `<button data-day="${d}" aria-label="${label}" aria-pressed="${picked===d}" ${d===nowDay?'aria-current="date"':''}
      style="${i===1?'grid-column:'+(new Date(year,num-1,1).getDay()+1):''}">${i}<small>${hasEvent?'<i></i>':''}${hasBirth?'<i class="pink"></i>':''}</small></button>`;
  }
  $('#days').innerHTML=grid;
  let items, heading;
  if(picked){
    items=rows.filter(e=>onDate(e,picked));
    heading=thaiDate(picked,{day:'numeric',month:'long',year:'numeric'});
  } else if(filterBy==='next'){
    const y=+nowDay.slice(0,4);
    items=[...events,...birthdayRows(y),...birthdayRows(y+1)].filter(e=>e.end>=nowDay);
    heading='วันนี้และเร็ว ๆ นี้';
  } else if(filterBy==='month'){
    items=rows.filter(e=>e.start.slice(0,7)<=month && e.end.slice(0,7)>=month);
    heading=monthTitle;
  } else {
    items=events.filter(e=>filterBy==='past'?e.end<nowDay:e.type===filterBy);
    heading={past:'กิจกรรมที่ผ่านมา',concert:'คอนเสิร์ต',release:'ซิงเกิล'}[filterBy];
  }
  items.sort((a,b)=>a.start.localeCompare(b.start));
  if(filterBy==='past') items.reverse();
  if(filterBy==='next') items=items.slice(0,5);
  $('#agendaTitle').textContent=heading;
  $('#scheduleList').innerHTML=items.map(e=>{
    const days=(Date.parse(e.start)-Date.parse(nowDay))/86400000;
    const state=e.end<nowDay?'ผ่านแล้ว':days<=0?'วันนี้':'อีก '+days+' วัน';
    const date=`<small>${shortDay(e.start)}${e.end===e.start?'':' – '+shortDay(e.end)} · ${e.start.slice(0,4)}  /  ${state}</small>`;
    if(e.id) return `<button class="birth" data-profile="${e.id}"><img alt="" src="assets/${e.id}.webp"><span>${date}<strong>${e.title}</strong></span>${icon('arrow')}</button>`;
    return `<details><summary><span>${date}<strong>${e.title}</strong>${e.venue}</span>${icon('plus')}</summary><p>${e.info} ${e.post?'<a class="link" href="story.html?post='+e.post+'">อ่านต่อ →</a>':''}</p></details>`;
  }).join('') || '<p class="free">ยังไม่มีรายการในวันนี้</p>';
  if(!reducedMotion.matches) $('#scheduleList').animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:260});
}
function planMode(mode, date=''){
  filterBy=mode;
  picked=date;
  if(mode==='next') month=nowDay.slice(0,7);
  document.querySelectorAll('#scheduleFilters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===mode));
  renderPlan();
}
filters('#scheduleFilters',mode=>planMode(mode));
function moveMonth(step){
  const d=new Date(+month.slice(0,4),+month.slice(5)-1+step,1);
  if(d.getFullYear()<1000 || d.getFullYear()>9999)return;
  month=d.getFullYear()+'-'+pad(d.getMonth()+1);
  planMode('month');
}
$('#prevMonth').onclick=()=>moveMonth(-1);
$('#nextMonth').onclick=()=>moveMonth(1);
$('#today').onclick=()=>planMode('next');
$('#days').onclick=e=>{
  const d=e.target.closest('[data-day]')?.dataset.day;
  if(!d)return;
  if(d===picked) planMode('month'); else planMode('day',d);
  $('#days [data-day="'+d+'"]').focus({preventScroll:true});
};
$('#scheduleList').onclick=e=>{
  const id=e.target.closest('[data-profile]')?.dataset.profile;
  if(id)openMember(id);
};
renderPlan();
setInterval(()=>{
  const day=bangkok.format(new Date());
  if(day!==nowDay){nowDay=day;planMode(filterBy,picked);}
},60000);

const oshi=$('#oshi');
function syncLikes(){
  document.querySelectorAll('[data-like]').forEach(b=>b.setAttribute('aria-pressed',favorites.has(b.dataset.like)));
  document.querySelectorAll('.oshi-open').forEach(b=>b.classList.toggle('liked',favorites.size>0));
  if(!selected)return;
  const saved=favorites.has(selected.id);
  $('#saveOshi').setAttribute('aria-pressed',saved);
  $('#saveOshi').innerHTML=icon('heart')+(saved?'นำออกจาก My Oshi':'เพิ่มใน My Oshi');
}
function toggleOshi(id){
  if(favorites.has(id))favorites.delete(id); else favorites.add(id);
  try{ localStorage.setItem('cgm48.favorites',JSON.stringify([...favorites])); }
  catch{persistent=false;}
  syncLikes();
  if(oshi.open)renderSaved();
}
function renderSaved(){
  const list=members.filter(m=>favorites.has(m.id));
  $('#savedNote').textContent=(list.length?'สมาชิกที่เลือก '+list.length+' คน':'กดหัวใจบนรูปสมาชิกเพื่อเพิ่มคนที่ชอบ')+(persistent?' · บันทึกในเบราว์เซอร์นี้':' · บันทึกได้เฉพาะครั้งนี้');
  $('#savedList').innerHTML=list.map(m=>`<div><button data-profile="${m.id}"><img src="assets/${m.id}.webp" alt=""><span>${m.name}<small>วันเกิด ${birthdayLabel(m.id)}</small></span></button><button aria-label="นำ ${m.name} ออก" data-remove="${m.id}">${icon('heart')}</button></div>`).join('');
  const personal=$('#personal');
  personal.replaceChildren();
  const matched=(window.officialVideos||[]).filter(v=>list.some(m=>v.title.toLowerCase().split(/[^a-z]+/).includes(m.name.toLowerCase())||v.title.includes(m.thai)));
  if(matched.length)personal.append('วิดีโอที่มีชื่อสมาชิก');
  for(const v of matched){
    const a=document.createElement('a');
    a.href='https://www.youtube.com/watch?v='+v.id;
    a.textContent=v.title+' ↗';
    a.target='_blank';a.rel='noopener';
    personal.append(a);
  }
}
$('#savedList').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.remove)return toggleOshi(b.dataset.remove);
  oshi.close();openMember(b.dataset.profile);
};
$('#saveOshi').onclick=()=>toggleOshi(selected.id);
document.querySelectorAll('.oshi-open').forEach(b=>b.onclick=()=>{menu(false);renderSaved();oshi.showModal();});
$('#oshi .closeOshi').onclick=$('#oshi .btn').onclick=()=>oshi.close();
syncLikes();

