// Sample programmes for the seat picker. These are not live events or inventory.
const concerts = [
  {
    id: 'station', name: 'สถานีเชียงใหม่ Live', image: 'station',
    city: 'เชียงใหม่', venue: 'เชียงใหม่ ฮอลล์', date: '16 ม.ค. 2027',
    times: ['14:00', '19:00'],
    prices: [2500, 1800, 1200],
    occupied: [
      'A2 A3 A7 B4 B5 B6 C1 C2 C4 D6 D7 E2 E3 F5 F6 G8 H1',
      'A1 A4 A5 A6 B2 B3 C3 C7 C8 D5 E1 E2 F6 G3 G4 H7 H8'
    ]
  },
  {
    id: 'dreams', name: 'Journey of Dreams', image: 'hill',
    city: 'กรุงเทพฯ', venue: 'MCC Hall บางกะปิ', date: '23 ม.ค. 2027',
    times: ['13:00', '18:00'],
    prices: [3200, 2200, 1500],
    occupied: [
      'A1 A2 A4 A5 B3 B4 B7 C2 C5 C6 D4 E3 E7 F2 F3 H5',
      'A2 A6 A7 B1 B2 B5 B6 C4 C5 D1 D2 D3 E6 F3 F4 G8 H2 H3'
    ]
  }
];
