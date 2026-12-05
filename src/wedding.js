import coverPhoto from './assets/garden-wedding.webp'
import storyPhoto from './assets/garden-portrait.webp'

export const wedding = {
  bride: 'Pim',
  groom: 'Mork',
  brideThai: 'พิม',
  groomThai: 'หมอก',
  startsAt: '2027-12-26T15:30:00+07:00',
  endsAt: '2027-12-26T21:00:00+07:00',
  timeZone: 'Asia/Bangkok',
  venue: 'บ้านปาร์คนายเลิศ',
  venueEnglish: 'Nai Lert Park Heritage Home',
  city: 'กรุงเทพฯ',
  address: 'ซอยสมคิด ถนนเพลินจิต กรุงเทพมหานคร',
  mapQuery: 'Nai Lert Park Heritage Home, Bangkok',
  coverPhoto,
  storyPhoto,
  storyTitle: ['จากกาแฟแก้วแรก', 'ถึงวันแต่งงาน'],
  story: [
    'เราเจอกันครั้งแรกในวันฝนตก ระหว่างหลบฝนอยู่หน้าร้านกาแฟร้านเดียวกัน จากกาแฟแก้วนั้น เราเริ่มหาเหตุผลกลับมาที่ร้านเดิมบ่อยขึ้น จนเจ้าของร้านจำได้ว่าเราสั่งอะไรโดยไม่ต้องถาม',
    'วันนี้เรากำลังจะเริ่มต้นบทใหม่ด้วยกัน และอยากให้คนสำคัญของเราได้มาอยู่ในวันนั้นด้วย',
  ],
  schedule: [
    { time: '15:30', title: 'ต้อนรับแขก', detail: 'ลงทะเบียนและถ่ายภาพร่วมกัน', icon: 'sparkles' },
    { time: '16:30', title: 'พิธีแต่งงาน', detail: 'ร่วมเป็นสักขีพยานในพิธีแลกแหวน', icon: 'rings' },
    { time: '18:00', title: 'งานเลี้ยงฉลอง', detail: 'รับประทานอาหารและฉลองด้วยกัน', icon: 'glass' },
  ],
  dressCode: [
    { name: 'ครีม', color: '#eee6d5' },
    { name: 'น้ำเงินหม่น', color: '#a6b7cb' },
    { name: 'เขียวเสจ', color: '#a7ac99' },
    { name: 'น้ำเงินเข้ม', color: '#344965' },
  ],
  rsvpEndpoint: '',
}
