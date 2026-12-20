const $ = selector => document.querySelector(selector);
const requested = new URLSearchParams(location.search).get('show');
const show = concerts.find(item => item.id === requested) || concerts[0];
const money = price => price.toLocaleString('en-US') + ' บาท';
const zones = ['AB', 'CDE', 'FGH'];
const rounds = show.times.map(() => new Set());
const prices = new Map();
let round = 0;

document.title = 'เลือกที่นั่ง · ' + show.name + ' | CGM48';
$('#showName').textContent = show.name;
$('#showInfo').textContent = [show.date, show.venue, show.city].join(' · ');
$('#poster').src = 'assets/' + show.image + '.webp';

show.times.forEach((time, index) => {
  const button = document.createElement('button');
  button.textContent = time + ' น.';
  button.onclick = () => {
    if (round === index) return;
    round = index;
    renderHall();
  };
  $('#showTimes').append(button);
});

function renderHall() {
  [...$('#showTimes').children].forEach((button, index) => {
    button.setAttribute('aria-pressed', round === index);
  });
  const occupied = new Set(show.occupied[round].split(' '));
  $('#seatMap').replaceChildren();
  zones.forEach((letters, zone) => {
    const price = show.prices[zone];
    const block = document.createElement('div');
    block.className = 'zone zone-' + zone;
    const label = document.createElement('div');
    label.className = 'price';
    label.textContent = money(price);
    block.append(label);
    for (const row of letters) {
      const line = document.createElement('div');
      line.className = 'seat-row';
      line.innerHTML = `<b>${row}</b>`;
      for (let number = 1; number <= 8; number++) {
        const id = row + number;
        prices.set(id, price);
        const seat = document.createElement('button');
        seat.className = 'seat';
        seat.textContent = number;
        seat.dataset.seat = id;
        seat.disabled = occupied.has(id);
        seat.title = id + ' · ' + (seat.disabled ? 'ไม่ว่าง' : money(price));
        seat.setAttribute('aria-label', seat.title);
        seat.setAttribute('aria-pressed', rounds[round].has(id));
        seat.onclick = () => toggleSeat(id, seat);
        line.append(seat);
      }
      block.append(line);
    }
    $('#seatMap').append(block);
  });
  updateOrder();
}

function toggleSeat(id, seat) {
  const selected = rounds[round];
  if (!selected.delete(id)) selected.add(id);
  seat.setAttribute('aria-pressed', selected.has(id));
  updateOrder();
}

function updateOrder() {
  const seats = [...rounds[round]].sort();
  const total = seats.reduce((amount, id) => amount + prices.get(id), 0);
  $('#when').textContent = show.date + ' · รอบ ' + show.times[round] + ' น.';
  $('#seatTags').replaceChildren();
  if (!seats.length) $('#seatTags').textContent = 'แตะที่นั่งว่างบนผังเพื่อเลือกบัตร';
  for (const id of seats) {
    const tag = document.createElement('button');
    tag.textContent = id + ' ×';
    tag.setAttribute('aria-label', 'ยกเลิกที่นั่ง ' + id);
    tag.onclick = () => toggleSeat(id, $(`[data-seat="${id}"]`));
    $('#seatTags').append(tag);
  }
  $('#quantity').textContent = 'รวม ' + seats.length + ' ที่นั่ง';
  const price = $('#totalPrice');
  const changed = price.textContent && price.textContent !== money(total);
  price.textContent = money(total);
  if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    price.animate([{translate:'0 5px',opacity:.4},{translate:'0 0',opacity:1}],{duration:260});
  }
  $('#clear').hidden = !seats.length;
  $('#confirm').disabled = !seats.length;
}
$('#clear').onclick = () => {
  rounds[round].clear();
  $('#seatMap').querySelectorAll('[aria-pressed="true"]').forEach(seat => seat.setAttribute('aria-pressed', false));
  updateOrder();
};
$('#confirm').onclick = () => {
  $('#passTitle').textContent = show.name;
  $('#passVenue').textContent = show.venue + ' · ' + show.city;
  $('#passTime').textContent = $('#when').textContent;
  $('#passSeats').textContent = [...rounds[round]].sort().join(', ');
  $('#passTotal').textContent = $('#quantity').textContent + ' · ' + $('#totalPrice').textContent;
  $('#pass').showModal();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const head = $('.pass-head');
  for (let i = 0; i < 22; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.setAttribute('aria-hidden','true');
    piece.style.backgroundColor = ['#f8c568','#94eec4','#fff7d8','#e79989'][i%4];
    piece.style.left = 2 + Math.random()*96 + '%';
    head.append(piece);
    const fall = piece.animate([
      {transform:'translateY(-10px)',opacity:0},
      {opacity:1,offset:.2},
      {transform:`translate(${Math.random()*52-26}px,100px) rotate(${180+Math.random()*480}deg)`,opacity:0}
    ],{delay:Math.random()*220,duration:780+Math.random()*450,fill:'both'});
    fall.onfinish = fall.oncancel = () => piece.remove();
  }
};
$('#revise').onclick = () => $('#pass').close();
renderHall();

