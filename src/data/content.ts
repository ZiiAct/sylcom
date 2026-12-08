import logoImg from '@/assets/img/logo.webp';
import sylproBannerImg from '@/assets/img/sylpro-banner.webp';
import sylproGalleryImg from '@/assets/img/sylpro-gallery.webp';
import booksDateBannerImg from '@/assets/img/books-date-banner.webp';
import booksDateGalleryImg from '@/assets/img/books-date-gallery.webp';
import meethinkCardImg from '@/assets/img/meethink-card.webp';
import meethinkBannerImg from '@/assets/img/meethink-banner.webp';
import meethinkGalleryImg from '@/assets/img/meethink-gallery.webp';

import misi1Svg from '@/assets/svg/misi-1.svg';
import misi2Svg from '@/assets/svg/misi-2.svg';
import misi3Svg from '@/assets/svg/misi-3.svg';
import misi4Svg from '@/assets/svg/misi-4.svg';

export const ASSETS = {
  logo: logoImg,
  sylproBanner: sylproBannerImg,
  sylproGallery: sylproGalleryImg,
  booksDateBanner: booksDateBannerImg,
  booksDateGallery: booksDateGalleryImg,
  meethinkCard: meethinkCardImg,
  meethinkBanner: meethinkBannerImg,
  meethinkGallery: meethinkGalleryImg,
};

export interface ActivityItem {
  id: string;
  slug: string;
  title: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerDesc: string;
  cardDesc: string;
  homeCardDesc: string;
  homeCardFontSize: number;
  kegiatanCardFontSize: number;
  date: string;
  detailDate: string;
  time: string;
  locationLines: string[];
  registrationDeadline: string;
  detailParagraphs: string[];
  cardImage: string;
  cardImageVariant: 'sylpro' | 'books-date' | 'meethink';
  galleryImages: string[];
  adminPhone: string;
  instagramHandle: string;
  instagramUrl: string;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    slug: 'sylpro',
    title: 'SYLPRO',
    bannerTitle: 'SYLPRO',
    bannerSubtitle: 'Strategic Youth Leadership Program',
    bannerDesc:
      'Kegiatan yang menghadirkan pihak eksternal sesuai pendekatan pentahelix untuk memberi wawasan tentang kolaborasi di lingkungan luas.',
    cardDesc:
      'Strategic Youth Leadership Program (SYLPRO) merupakan program pengembangan kepemimpinan pemuda berbasis pendekatan pentahelix (Akademisi, Bisnis, goverment, Community, Media)',
    homeCardDesc:
      'Strategic Youth Leadership Program (SYLPRO) merupakan program pengembangan kepemimpinan pemuda berbasis pendekatan pentahelix (Akademisi, Bisnis, goverment, Community, Media)',
    homeCardFontSize: 14,
    kegiatanCardFontSize: 14,
    date: '31 Oktober 2026',
    detailDate: '31 Oktober 2026',
    time: 'Pukul 09:00 - 17:00 GMT+7',
    locationLines: ['Auditorium Ahmad Dahlan', 'Universitas Muhammadiyah Bandung'],
    registrationDeadline: 'Batas Registrasi: 28 Okt 2026',
    detailParagraphs: [
      'Strategic Youth Leadership Program (SYLPRO) merupakan program pengembangan kepemimpinan pemuda berbasis pendekatan pentahelix (Akademisi, Bisnis, goverment, Community, Media) yang diselenggarakan oleh SYLCOM sebagai wadah pembelajaran strategis bagi mahasiswa dan generasi muda Indonesia.',
    ],
    cardImage: sylproBannerImg,
    cardImageVariant: 'sylpro',
    galleryImages: [sylproGalleryImg, sylproBannerImg],
    adminPhone: '0851-5077-7751',
    instagramHandle: '@sylcom.id',
    instagramUrl: 'https://www.instagram.com/sylcom.id/',
  },
  {
    id: '2',
    slug: 'books-date',
    title: 'BOOK’S DATE',
    bannerTitle: 'BOOK’S DATE',
    bannerSubtitle: 'Ruang Baca Bersama Terbuka',
    bannerDesc:
      'Mengajak peserta untuk membaca, lalu mendiskusikan isi buku secara mendalam.',
    cardDesc:
      'Book’s Date adalah wadah bagi internal komunitas untuk meluangkan waktu membaca bersama dan kemudian berdiskusi secara mendalam mengenai buku yang telah dibaca.',
    homeCardDesc:
      'Book’s Date adalah wadah bagi internal komunitas untuk meluangkan waktu membaca bersama dan kemudian berdiskusi secara mendalam mengenai buku yang dibaca.',
    homeCardFontSize: 20,
    kegiatanCardFontSize: 14,
    date: '06 Desember 2026',
    detailDate: '6 Desember 2026',
    time: 'Pukul 09:00 - 17:00 GMT+7',
    locationLines: ['Kelurahan Tamansari, Kecamatan Pulomerak, Kota Cilegon, Banten'],
    registrationDeadline: 'Batas Registrasi: 05 Dec 2026',
    detailParagraphs: [
      'Book’s Date adalah wadah bagi internal komunitas untuk meluangkan waktu membaca bersama dan kemudian berdiskusi secara mendalam mengenai buku yang telah dibaca. Program ini bertujuan untuk menumbuhkan kembali minat literasi di tengah dominasi media digital, sekaligus menjadi forum silaturahmi yang produktif untuk seluruh anggota.',
    ],
    cardImage: booksDateBannerImg,
    cardImageVariant: 'books-date',
    galleryImages: [booksDateGalleryImg, booksDateBannerImg],
    adminPhone: '0851-5077-7751',
    instagramHandle: '@sylcom.id',
    instagramUrl: 'https://www.instagram.com/sylcom.id/',
  },
  {
    id: '3',
    slug: 'sylcom-meethink',
    title: 'SYLCOM MEETHINK',
    bannerTitle: 'SYLCOM MEETHINK',
    bannerSubtitle: 'Forum Diskusi Tematik',
    bannerDesc:
      'Sebagai ruang bertukar gagasan dan melatih berpikir kritis. Setiap sesi mengangkat sebuah topik yang akan dipantik oleh narasumber.',
    cardDesc:
      'SYLCOM Meethink adalah forum diskusi tematik yang diinisiasi oleh Divisi Riset & Kajian sebagai ruang temu gagasan, refleksi isu, dan latihan berpikir kritis di antara anggota.',
    homeCardDesc:
      'SYLCOM Meethink adalah forum diskusi tematik yang diinisiasi oleh Divisi Riset & Kajian sebagai ruang temu gagasan, refleksi isu, dan latihan berpikir kritis di antara anggota.',
    homeCardFontSize: 20,
    kegiatanCardFontSize: 14,
    date: '18 Desember 2026',
    detailDate: '18 Desember 2026',
    time: 'Pukul 09:00 - 17:00 GMT+7',
    locationLines: ['Kelurahan Tamansari, Kecamatan Pulomerak, Kota Cilegon, Banten'],
    registrationDeadline: 'Batas Registrasi: 05 Dec 2026',
    detailParagraphs: [
      'SYLCOM Meethink adalah forum diskusi tematik yang diinisiasi oleh Divisi Riset & Kajian sebagai ruang temu gagasan, refleksi isu, dan latihan berpikir kritis di antara anggota.',
      'Setiap sesi menghadirkan satu topik menarik yang berkaitan dengan dunia kepemudaan, sosial, pendidikan, atau keumatan, yang dipantik oleh anggota atau narasumber, lalu dikembangkan melalui diskusi terbuka bersama moderator dan audiens.',
    ],
    cardImage: meethinkCardImg,
    cardImageVariant: 'meethink',
    galleryImages: [meethinkGalleryImg, meethinkBannerImg, meethinkCardImg],
    adminPhone: '0851-5077-7751',
    instagramHandle: '@sylcom.id',
    instagramUrl: 'https://www.instagram.com/sylcom.id/',
  },
];

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  detailTitleLines: string[];
  summary: string;
  relatedSummary: string;
  image: string;
  heroObjectPosition: string;
  bodyParagraphs: string[];
  bodyFontSize: number;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    slug: 'sylpro',
    title: 'SYLPRO',
    detailTitleLines: ['SYLPRO', '(Strategic Youth Leadership Program)'],
    summary:
      'Program pengembangan kepemimpinan pemuda berbasis pendekatan pentahelix (Akademisi, Bisnis, goverment, Community, Media)',
    relatedSummary:
      'Kegiatan yang menghadirkan pihak eksternal sesuai pendekatan pentahelix untuk memberi wawasan tentang kolaborasi di lingkungan luas.',
    image: sylproBannerImg,
    heroObjectPosition: 'center 46%',
    bodyParagraphs: [
      'Strategic Youth Leadership Program (SYLPRO) merupakan program pengembangan kepemimpinan pemuda berbasis pendekatan pentahelix (Akademisi, Bisnis, goverment, Community, Media) yang diselenggarakan oleh SYLCOM sebagai wadah pembelajaran strategis bagi mahasiswa dan generasi muda Indonesia.',
      'Kegiatan ini menghadirkan tokoh nasional dari berbagai sektor strategis untuk memberikan wawasan, pengalaman, dan inspirasi kepemimpinan kepada peserta melalui seminar nasional, panel discussion, dan sesi interaktif.\nMelalui kegiatan ini, peserta diharapkan mampu memahami pentingnya kolaborasi lintas sektor serta memiliki kesiapan dalam menghadapi tantangan global di era disrupsi dan transformasi digital.',
    ],
    bodyFontSize: 24,
  },
  {
    id: '2',
    slug: 'sylcom-meethink',
    title: 'SYLCOM MEETHINK',
    detailTitleLines: ['SYLCOM MEETHINK'],
    summary:
      'Forum diskusi tematik yang diinisiasi oleh Divisi Riset & Kajian sebagai ruang temu gagasan, refleksi isu, dan latihan berpikir kritis di antara anggota.',
    relatedSummary:
      'Sebagai ruang bertukar gagasan dan melatih berpikir kritis. Setiap sesi mengangkat sebuah topik yang akan dipantik oleh narasumber.',
    image: meethinkBannerImg,
    heroObjectPosition: 'center 58%',
    bodyParagraphs: [
      'SYLCOM Meethink adalah forum diskusi tematik yang diinisiasi oleh Divisi Riset & Kajian sebagai ruang temu gagasan, refleksi isu, dan latihan berpikir kritis di antara anggota.',
      'Setiap sesi menghadirkan satu topik menarik yang berkaitan dengan dunia kepemudaan, sosial, pendidikan, atau keumatan, yang dipantik oleh anggota atau narasumber, lalu dikembangkan melalui diskusi terbuka bersama moderator dan audiens.',
    ],
    bodyFontSize: 24,
  },
  {
    id: '3',
    slug: 'books-date',
    title: 'BOOK’S DATE',
    detailTitleLines: ['BOOK’S DATE'],
    summary:
      'Book’s Date adalah wadah bagi internal komunitas untuk meluangkan waktu membaca bersama dan kemudian berdiskusi secara mendalam mengenai buku yang telah dibaca.',
    relatedSummary:
      'Mengajak peserta untuk membaca, lalu mendiskusikan isi buku secara mendalam.',
    image: booksDateBannerImg,
    heroObjectPosition: 'center 50%',
    bodyParagraphs: [
      'Book’s Date adalah wadah bagi internal komunitas untuk meluangkan waktu membaca bersama dan kemudian berdiskusi secara mendalam mengenai buku yang telah dibaca. Program ini bertujuan untuk menumbuhkan kembali minat literasi di tengah dominasi media digital, sekaligus menjadi forum silaturahmi yang produktif untuk seluruh anggota.',
    ],
    bodyFontSize: 20,
  },
];

export const ABOUT_MISSIONS = [
  {
    id: 1,
    icon: misi1Svg,
    iconWidth: 94,
    iconHeight: 138,
    text: 'Menjadi wadah bertumbuh, belajar, dan berkarya bagi pemuda yang ingin memberi dampak nyata.',
    isPentahelix: false,
  },
  {
    id: 2,
    icon: misi2Svg,
    iconWidth: 117,
    iconHeight: 142,
    text: 'Mengembangkan potensi dan kepemimpinan anggota melalui pelatihan, mentoring, dan pembinaan karakter.',
    isPentahelix: false,
  },
  {
    id: 3,
    icon: misi3Svg,
    iconWidth: 130,
    iconHeight: 119,
    text: 'Mendorong lahirnya pemimpin muda strategis di lima sektor Pentahelix : Pemerintahan, Bisnis, Akademis, Komunitas Sosial, dan Media.',
    isPentahelix: true,
  },
  {
    id: 4,
    icon: misi4Svg,
    iconWidth: 118,
    iconHeight: 146,
    text: 'Menguatkan kapasitas intelektual, spiritual, dan emosional anggota secara berkelanjutan.',
    isPentahelix: false,
  },
];

export const CORE_VALUES_TOP = [
  {
    letter: 'I',
    titleLines: ['Integritas'],
    description:
      'Menjunjung tinggi kejujuran, tanggung jawab, dan konsistensi dalam setiap tindakan sebagai landasan membangun kepercayaan dan karakter kepemimpinan.',
    textWidth: 265,
  },
  {
    letter: 'I',
    titleLines: ['Inovasi'],
    description:
      'Mendorong kreativitas dan pemikiran terbuka untuk menghasilkan ide serta solusi baru dalam menghadapi berbagai tantangan.',
    textWidth: 225,
  },
];

export const CORE_VALUES_BOTTOM = [
  {
    letter: 'K',
    titleLines: ['Kolaborasi'],
    description:
      'Membangun kerja sama yang positif dengan saling menghargai ide, berbagi pengalaman, dan mencapai tujuan bersama.',
    textWidth: 225,
  },
  {
    letter: 'K',
    titleLines: ['Kontribusi'],
    description:
      'Menumbuhkan kepedulian dan semangat untuk memberikan dampak positif bagi lingkungan, masyarakat, dan komunitas.',
    textWidth: 225,
  },
  {
    letter: 'K',
    titleLines: ['Kepemimpinan', 'Berkelanjutan'],
    description:
      'Mengembangkan jiwa kepemimpinan yang adaptif dan bertanggung jawab untuk menciptakan perubahan positif secara berkelanjutan.',
    textWidth: 225,
  },
];

export const PENTAHELIX_FOCUS = [
  {
    letter: 'G',
    titleLines: ['Government', '(Pemerintahan)'],
    description:
      'Pemerintah berperan dalam menciptakan kebijakan, regulasi, serta dukungan yang dapat mendorong terwujudnya perubahan sosial. Melalui peran ini, pemerintah menjadi fasilitator yang menyediakan kesempatan bagi berbagai pihak untuk berkolaborasi dalam menciptakan solusi yang berkelanjutan.',
  },
  {
    letter: 'A',
    titleLines: ['Academics', '(Akademisi)'],
    description:
      'Akademisi berperan memberikan kontribusi melalui ilmu pengetahuan, penelitian, pendidikan, dan inovasi. Akademisi menjadi sumber wawasan yang dapat membantu mengidentifikasi permasalahan, merumuskan solusi, dan mendukung terciptanya perubahan yang berdampak.',
  },
  {
    letter: 'B',
    titleLines: ['Bussiness', '(Dunia Usaha)'],
    description:
      'Dunia usaha berperan dalam mendorong pertumbuhan ekonomi melalui inovasi, pengembangan produk, penyediaan sumber daya, serta dukungan pendanaan. Sektor ini juga dapat berkontribusi dalam menciptakan peluang kolaborasi dan memberikan dampak positif bagi masyarakat.',
  },
  {
    letter: 'C',
    titleLines: ['Community', '(Komunitas)'],
    description:
      'Masyarakat dan komunitas merupakan bagian penting dalam proses terciptanya perubahan sosial. Berperan sebagai penggerak sekaligus penerima manfaat, komunitas dapat mengidentifikasi kebutuhan di lingkungannya untuk mewujudkan perubahan yang relevan dan berkelanjutan.',
  },
  {
    letter: 'M',
    titleLines: ['Media'],
    description:
      'Media berperan sebagai jembatan informasi yang menghubungkan berbagai pihak dengan masyarakat luas. Melalui penyebaran informasi, publikasi, dan komunikasi yang efektif, media membantu meningkatkan kesadaran publik serta memperkuat dampak dari berbagai inisiatif dan gerakan sosial.',
  },
];
