// Duyuru ve etkinlikler listesi. Anasayfa kismi ve /duyurular sayfasi
// ayni veriyi kullanir.

export const itemColor = (tag) =>
  ({
    Duyuru: 'bg-ocean/10 text-ocean',
    'Çalıştay': 'bg-gold/20 text-gold-600',
    Etkinlik: 'bg-ember/15 text-ember',
    'Çağrı': 'bg-navy/10 text-navy',
  })[tag.trim()] || 'bg-slate-100 text-slate-700'

export const announcements = [
  {
    date: '12 Haziran 2026',
    dateShort: '12.06',
    month: 'Haz',
    tag: 'Duyuru',
    title: '2026 Haziran Sayısı Yayında',
    body: 'Kulübümüzün ilk dijital sayısı, öğrenci ve akademisyen katkılarıyla yayında. Dergi sayfamızdan 3D çevirme efektli okuyucuyla ulaşabilirsiniz.',
  },
  {
    date: '24 Mayıs 2026',
    dateShort: '24.05',
    month: 'May',
    tag: 'Çalıştay',
    title: 'Bilişsel Davranışçı Terapi Paneli',
    body: 'Alan uzmanları eşliğinde düzenlenecek panele ön kayıtlar başladı. Sınırlı kontenjan, ücretsiz katılım.',
  },
  {
    date: '05 Mayıs 2026',
    dateShort: '05.05',
    month: 'May',
    tag: 'Etkinlik',
    title: 'Psikoloji ve Sanat Buluşması',
    body: 'Sinema ve psikoloji üzerine interaktif bir söyleşi; üyelerimize açıktır.',
  },
  {
    date: '18 Nisan 2026',
    dateShort: '18.04',
    month: 'Nis',
    tag: 'Çağrı',
    title: 'Yeni Üye Kayıtları Açıldı',
    body: 'Kulübümüze katılmak isteyen tüm Acıbadem öğrencileri kayıt formunu doldurabilir; kulüp etkinliklerine katılım sağlayabilir.',
  },
]
