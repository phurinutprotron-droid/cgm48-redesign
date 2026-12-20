const stories=[
  {slug:'santy',date:'2026-12-20',label:'กิจกรรม',title:'คริสต์มาสนี้พบกับ BNK48 และ CGM48 ที่ Santy Factory',image:'assets/chiang-mai.webp',
   paragraphs:['วันที่ 25–27 ธันวาคม 2026 สองวงพี่น้องจะมาพบแฟน ๆ ที่ MCC Hall เดอะมอลล์ไลฟ์สโตร์ บางกะปิ กรุงเทพฯ ในงาน Santy Factory','งานจัดตลอดสามวัน เวลา 10.30–21.00 น. หากอยากไปเจอสมาชิกคนโปรด อย่าลืมเช็กรอบกิจกรรมและเงื่อนไขการเข้าร่วมของแต่ละวันก่อนออกเดินทาง'],
   sources:[['รายละเอียดงานจาก Brickinfo','https://brickinfotv.com/event/bnk48-cgm48-santy-factory']]},
  {slug:'exhibition',date:'2026-12-09',label:'นิทรรศการ',title:'จากเสียงซึงถึงผ้าไหมสันกำแพง เบื้องหลังเวที “สถานีเชียงใหม่”',image:'assets/station.webp',
   paragraphs:['เสียงสะล้อ ซึง และขลุ่ยที่ได้ยินบนเวทีเกิดจากการทำงานร่วมกับนักดนตรีท้องถิ่น นิทรรศการ CGM48 The Original Stage ในเทศกาล Chiang Mai Design Week ชวนตามไปดูว่าเสียงเหล่านี้เข้ามาอยู่ในเพลงของวงได้อย่างไร','อีกมุมหนึ่งของงานพาไปดูผ้าไหมสันกำแพงที่ใช้ทำชุดแสดง ลองสังเกตการเคลื่อนไหวของมือสมาชิกในคลิป แล้วมองหาร่องรอยของฟ้อนขันดอกและฟ้อนสาวไหม','นิทรรศการจัดวันที่ 5–13 ธันวาคม 2026 ที่ Muan More Space เชียงใหม่ พร้อมกิจกรรมแจกลายเซ็นในวันที่ 12 และ 13 ธันวาคม'],
   sources:[['ชมคลิปพาชมงาน','https://www.youtube.com/watch?v=M7jiWf5RV04'],['Chiang Mai Design Week','https://www.chiangmaidesignweek.com/cmdw2026/program/166240'],['ประกาศกิจกรรม','https://www.youtube.com/watch?v=NkZj6D0nnkI']]},
  {slug:'station',date:'2026-12-05',label:'ผลงานเพลง',title:'ชมมิวสิกวิดีโอ “สถานีเชียงใหม่” เพลงหลักจาก CGM48 Original Stage',image:'assets/station.webp',
   paragraphs:['จากถนนหมายเลข 106 ในซิงเกิลเปิดตัว มาถึงชานชาลาใน “สถานีเชียงใหม่” ครั้งนี้ CGM48 กลับมาเล่าเรื่องเมืองของวงผ่านเพลงหลักของการแสดง Original Stage','ชมมิวสิกวิดีโอฉบับเต็มได้ทางช่อง CGM48 Official แล้วตามไปดูเบื้องหลังดนตรีและชุดแสดงในเรื่องราวจากนิทรรศการที่เชียงใหม่'],
   sources:[['ชม MV ทาง YouTube','https://www.youtube.com/watch?v=BVVsngvVpY0'],['อ่านเบื้องหลังการแสดง','story.html?post=exhibition']]},
  {slug:'about',label:'รู้จักวง',title:'CGM48 จากถนนสาย 106 ถึงสถานีเชียงใหม่',image:'assets/station.webp',
   paragraphs:['CGM48 คือวงไอดอลน้องสาวของ BNK48 ที่มีบ้านอยู่ในเชียงใหม่ วันที่ 9 กุมภาพันธ์ 2020 สมาชิกได้ขึ้นเวทีเปิดตัวที่ MAYA เชียงใหม่ พร้อมซิงเกิลแรก “เชียงใหม่ 106”','ถนนหมายเลข 106 ในชื่อเพลงเป็นเส้นทางสู่เชียงใหม่ เช่นเดียวกับเส้นทางของสมาชิกจากหลายจังหวัดที่เดินทางมารวมตัวกันเพื่อทำตามความฝัน','หลายปีต่อมา เรื่องของเมืองยังอยู่ในการแสดงของวง ใน Original Stage “สถานีเชียงใหม่” นักดนตรีท้องถิ่นนำเสียงเครื่องดนตรีพื้นเมืองมาร่วมกับดนตรีป๊อป ส่วนผ้าไหมจากสันกำแพงกลายเป็นส่วนหนึ่งของชุดบนเวที'],
   sources:[['รู้จักสมาชิก','index.html#members'],['ย้อนดูวันเปิดตัวที่ PRSociety','https://www.prsociety.net/256223/'],['เรื่องราวของ Original Stage','https://www.chiangmaidesignweek.com/cmdw2026/program/166240']]}
];
const article=document.querySelector('#story');
if(article){
  const slug=new URLSearchParams(location.search).get('post');
  const post=stories.find(s=>s.slug===slug);
  if(post){
    document.title=post.title+' | CGM48';
    const stamp=post.date?new Date(post.date).toLocaleDateString('th-TH-u-ca-gregory',{dateStyle:'long'}):'CGM48';
    article.innerHTML=`<div>${post.label} · ${stamp}</div><h1>${post.title}</h1><img src="${post.image}" alt="">
    ${post.paragraphs.map(p=>'<p>'+p+'</p>').join('')}<aside>${post.sources.map(([label,url])=>`<a href="${url}">${label} →</a>`).join('')}</aside>`;
  }
}
