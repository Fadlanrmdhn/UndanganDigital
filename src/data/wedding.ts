export interface CouplePerson {
  nickname: string;
  fullName: string;
  title: string;
  childOrder: string;
  fatherName: string;
  motherName: string;
  instagram: string;
  photo: string;
}

export interface EventDetail {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  address: string;
  mapUrl: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  icon: "rings" | "sparkle" | "utensils" | "camera";
}

export interface LoveStoryItem {
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  accentColor: string;
}

export interface DressCodeColor {
  name: string;
  hex: string;
}

export const WEDDING_DATA = {
  slug: "alya-hakim",
  coupleTitle: "Alya & Hakim",
  monogram: "A & H",
  tagline: "THE WEDDING OF",
  // ISO date in WIB (+07:00) for countdown & calendar export
  weddingDateIso: "2027-02-14T08:00:00+07:00",
  weddingEndIso: "2027-02-14T14:00:00+07:00",
  weddingDateDisplay: "Minggu, 14 Februari 2027",
  weddingDateShort: "14 . 02 . 2027",
  city: "Jakarta Selatan",
  heroImage: "/images/hero-cover.jpg",
  music: {
    title: "About You",
    artist: "The 1975",
    src: "/audio/about-you.mp3",
    // 0 = intro orkestra, 25 = full instrumen, 184 = bridge ikonik ("There was something 'bout you...")
    startTimeSeconds: 0,
    volume: 0.55,
  },
  quote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
    translation:
      "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    source: "QS. Ar-Rum : 21",
  },
  bride: {
    nickname: "Alya",
    fullName: "Alya Putri Pratama, S.Ars.",
    title: "The Bride",
    childOrder: "Putri Pertama dari",
    fatherName: "Bapak Ir. Hendra Pratama",
    motherName: "Ibu Ratna Dewi Kusuma",
    instagram: "alyapratama",
    photo: "/images/bride.jpg",
  } satisfies CouplePerson,
  groom: {
    nickname: "Hakim",
    fullName: "Muhammad Hakim Ramadhan, S.Kom.",
    title: "The Groom",
    childOrder: "Putra Kedua dari",
    fatherName: "Bapak Drs. Ahmad Fauzi",
    motherName: "Ibu Siti Aminah Rahayu",
    instagram: "hakimramadhan",
    photo: "/images/groom.jpg",
  } satisfies CouplePerson,
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      subtitle: "Sacred Vows & Blessing",
      dateLabel: "Minggu, 14 Februari 2027",
      timeLabel: "08.00 – 10.00 WIB",
      venueName: "Glass House, Plataran Dharmawangsa",
      address: "Jl. Dharmawangsa Raya No. 6, Kebayoran Baru, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Plataran+Dharmawangsa+Jakarta",
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      subtitle: "Wedding Celebration & Dinner",
      dateLabel: "Minggu, 14 Februari 2027",
      timeLabel: "11.00 – 14.00 WIB",
      venueName: "Pendopo Utama, Plataran Dharmawangsa",
      address: "Jl. Dharmawangsa Raya No. 6, Kebayoran Baru, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Plataran+Dharmawangsa+Jakarta",
    },
  ] satisfies EventDetail[],
  mapEmbedUrl:
    "https://www.google.com/maps?q=Plataran+Dharmawangsa+Jakarta&output=embed",
  mapDirectionUrl: "https://maps.google.com/?q=Plataran+Dharmawangsa+Jakarta",
  schedule: [
    {
      time: "08:00",
      title: "Akad Nikah",
      description: "Prosesi ijab kabul & doa restu bersama keluarga inti",
      icon: "rings",
    },
    {
      time: "10:00",
      title: "Sungkeman & Foto Keluarga",
      description: "Momen hangat bersama orang tua & kerabat dekat",
      icon: "camera",
    },
    {
      time: "11:00",
      title: "Resepsi & Jamuan",
      description: "Penyambutan tamu undangan dan santap siang bersama",
      icon: "utensils",
    },
    {
      time: "13:00",
      title: "Ramah Tamah & Penutup",
      description: "Sesi foto sahabat, hiburan akustik, dan pelepasan",
      icon: "sparkle",
    },
  ] satisfies ScheduleItem[],
  dressCode: {
    note: "Kehadiran Anda adalah hadiah terindah. Bila berkenan, kenakan busana bernuansa palet warna lembut berikut:",
    colors: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Champagne", hex: "#D6C1A3" },
      { name: "Sage Olive", hex: "#76846B" },
      { name: "Warm Taupe", hex: "#9A8470" },
      { name: "Espresso", hex: "#3E342D" },
    ] satisfies DressCodeColor[],
  },
  loveStory: [
    {
      year: "2022",
      title: "Pertemuan Pertama",
      description:
        "Dipertemukan secara tak terduga dalam sebuah kolaborasi proyek desain dan teknologi di Jakarta. Obrolan singkat tentang kopi dan arsitektur menjadi awal cerita kami.",
      image: "/images/story-1.jpg",
    },
    {
      year: "2024",
      title: "Tumbuh & Melangkah Bersama",
      description:
        "Dua tahun saling mengenal, mendukung mimpi satu sama lain, dan belajar arti rumah bukan sekadar tempat—melainkan seseorang yang selalu pulang kepada kita.",
    },
    {
      year: "2026",
      title: "Khidmah & Lamaran",
      description:
        "Dengan restu kedua orang tua dan keluarga besar, Hakim mengkhitbah Alya dalam pertemuan hangat penuh syukur sebagai ikhtiar menuju ikatan suci.",
      image: "/images/details-rings.jpg",
    },
    {
      year: "2027",
      title: "Awal Babak Baru",
      description:
        "InsyaAllah pada 14 Februari 2027, kami mengikat janji sehidup semati. Doa restu Bapak/Ibu/Saudara/i menjadi keberkahan terindah di hari bahagia kami.",
    },
  ] satisfies LoveStoryItem[],
  gallery: [
    {
      id: "g1",
      src: "/images/hero-cover.jpg",
      alt: "Potret Prewedding Alya & Hakim",
      caption: "Golden Hour Serenity",
      aspect: "portrait",
    },
    {
      id: "g2",
      src: "/images/story-1.jpg",
      alt: "Alya & Hakim di taman konservatori",
      caption: "Walking Into Forever",
      aspect: "landscape",
    },
    {
      id: "g3",
      src: "/images/bride.jpg",
      alt: "Potret Mempelai Wanita Alya",
      caption: "Grace in Ivory",
      aspect: "portrait",
    },
    {
      id: "g4",
      src: "/images/groom.jpg",
      alt: "Potret Mempelai Pria Hakim",
      caption: "Timeless Poise",
      aspect: "portrait",
    },
    {
      id: "g5",
      src: "/images/details-rings.jpg",
      alt: "Cincin Pernikahan & Undangan",
      caption: "Two Rings, One Promise",
      aspect: "square",
    },
  ] satisfies GalleryPhoto[],
  gifts: {
    intro:
      "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Apabila memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya melalui amplop digital berikut:",
    accounts: [
      {
        id: "bca",
        bankName: "Bank Central Asia (BCA)",
        accountNumber: "5480912345",
        accountHolder: "Alya Putri Pratama",
        accentColor: "#1E3A5F",
      },
      {
        id: "mandiri",
        bankName: "Bank Mandiri",
        accountNumber: "1270009876543",
        accountHolder: "Muhammad Hakim Ramadhan",
        accentColor: "#8C6D3F",
      },
    ] satisfies BankAccount[],
    eWallet: {
      provider: "GoPay / OVO / Dana",
      number: "081234567890",
      holder: "Alya Putri Pratama",
    },
    physicalGift: {
      recipient: "Alya Putri Pratama & M. Hakim Ramadhan",
      phone: "0812-3456-7890",
      address:
        "Jl. Kemang Selatan VIII No. 18, Bangka, Mampang Prapatan, Jakarta Selatan 12730",
    },
  },
  closing: {
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
    regards: "Kami yang berbahagia,",
    families: "Kel. Bpk. Hendra Pratama & Kel. Bpk. Ahmad Fauzi",
  },
};
