// ============================================================
// GIFT CONFIG — Replace all [PLACEHOLDER] values with real content
// ============================================================

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string; // path inside /public
  audio: string; // path inside /public
  color: string; // accent color for card
}

export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  rotation: number; // initial tilt in degrees
}

export interface MathQuestion {
  id: string;
  question: string;
  answer: number;
  hint?: string;
}

export const giftConfig = {
  recipientName: "Novita Ramadhani Sofyan",
  senderName: "Ahmad Syarifullah Daulay",

  // ── Opening ────────────────────────────────────────────────
  opening: {
    title: "sebuah misi penjemputan sang kekasih",
    subtitle: "akuuu haraapp dengan iniii kamuu bisa cepat pulang dan memaafkan akuu yaaa ♡",
    startLabel: "yuk lanjut",
  },

  // ── Background music (starts on Start click) ───────────────
  backgroundMusic: {
    title: "Sampai Jadi Debu",
    artist: "Banda Neira",
    audio: "/music/Banda Neira - Sampai Jadi Debu.mp3",
  },

  // ── Open Letter ────────────────────────────────────────────
  letter: {
    greeting: "teruntuk wanita pujaanku yang sangat kucintai",
    paragraphs: [
      "pertama aku mau bilang makasih yaa udah mau jadi pacar akuu, makasih udah mau sabar ngadepin aku yang masih banyak kurang nya, makasih udah mau bertahan meskipun aku sering bikin kamu marah, kecewa, dan sakit hati, maafin aku yaaa, tapii tolong jangan tinggalin aku yaa, akuu udah menaruh semua cintaku sama kamuu, jadii tolongg pulaaangg dan kita mulai lagi dari nol yaaa",
    ],
    signature: "Forever yours, Ahmad Syarifullah Daulay♡",
    date: "16 Agustus 2026",
  },

  // ── Playlist ───────────────────────────────────────────────
  playlist: [
    {
      id: "song-1",
      title: "Kembali Pulang",
      artist: "Suara Kayu",
      cover: "/images/kembalipulang.jpeg",
      audio: "/music/Kembali Pulang - Suara Kayu feat. Feby Putri.mp3",
      color: "#F8DDE5",
    },
    {
      id: "song-2",
      title: "Hal",
      artist: "L",
      cover: "/images/hal.jpeg",
      audio: "/music/Hal - L.mp3",
      color: "#E8B8C5",
    },
    {
      id: "song-3",
      title: "Kita Usahakan Rumah Itu",
      artist: "Sal Priadi",
      cover: "/images/salpriadi.png",
      audio: "/music/Kita usahakan rumah itu - Sal Priadi.mp3",
      color: "#DDA8B8",
    },
    {
      id: "song-4",
      title: "Mesra-mesraanya kecil-kecilan dulu ",
      artist: "Sal Priadi",
      cover: "/images/salpriadi.png",
      audio: "/music/Sal Priadi - Mesra-mesraannya kecil-kecilan dulu.mp3",
      color: "#C98297",
    },
    {
      id: "song-5",
      title: "Semua aku dirayakan ",
      artist: "Nadin Amizah",
      cover: "/images/semuaakudirayakan.jpeg",
      audio: "/music/Semua Aku Dirayakan - Nadin Amizah.mp3",
      color: "#C98297",
    },
  ] as Track[],

  // ── Memories ───────────────────────────────────────────────
  memories: [
    {
      id: "mem-1",
      src: "/images/01.jpeg",
      alt: "pulang yaaaa",
      caption: "♡♡♡",
      rotation: -4,
    },
    {
      id: "mem-2",
      src: "/images/02.jpeg",
      alt: "maafinn akuu yaa",
      caption: "♡♡♡",
      rotation: 3,
    },
    {
      id: "mem-3",
      src: "/images/03.jpeg",
      alt: "sekarang aku udah banyak evaluasi dirii",
      caption: "♡♡♡",
      rotation: -2,
    },
    {
      id: "mem-4",
      src: "/images/04.jpeg",
      alt: "kita sama sama lagiii yaaa",
      caption: "♡♡♡",
      rotation: 5,
    },
    {
      id: "mem-5",
      src: "/images/05.jpeg",
      alt: "akuu takut banget kehilangan kamuu",
      caption: "♡♡♡",
      rotation: -3,
    },
    {
      id: "mem-6",
      src: "/images/06.jpeg",
      alt: "kitaa mulai dari nol lagii yaaa",
      caption: "♡♡♡",
      rotation: 2,
    },
  ] as MemoryPhoto[],

  // ── Mini Game ──────────────────────────────────────────────
  game: {
    introText: "You're the smartest person I know.\nHelp me put my heart back together ♡",
    completionTitle: "You put my heart back together ♡",
    completionSubtext: "I think you already had my heart anyway.",
    wrongMessages: [
      "Hmm... not quite, tutor 🎀",
      "Try again, you got this ♡",
      "Almost... think again.",
      "The heart is waiting for you ♡",
    ],
    questions: [
      {
        id: "q1",
        question: "A cube has an edge length of 5 cm.\nWhat is its volume? (in cm³)",
        answer: 125,
        hint: "Volume of cube = edge³",
      },
      {
        id: "q2",
        question: "A cuboid has length 8 cm, width 5 cm,\nand height 4 cm.\nWhat is its volume? (in cm³)",
        answer: 160,
        hint: "Volume = length × width × height",
      },
      {
        id: "q3",
        question: "A cylinder has radius 7 cm and height 10 cm.\nUse π = 22/7.\nWhat is its volume? (in cm³)",
        answer: 1540,
        hint: "Volume = π × r² × h",
      },
      {
        id: "q4",
        question: "A triangle has a base of 12 cm and\na height of 8 cm.\nWhat is its area? (in cm²)",
        answer: 48,
        hint: "Area = ½ × base × height",
      },
      {
        id: "q5",
        question: "If x + 15 = 42,\nwhat is the value of x?",
        answer: 27,
        hint: "Subtract 15 from both sides",
      },
    ] as MathQuestion[],
  },

  // ── Final Message ──────────────────────────────────────────
  final: {
    title: "One last thing...",
    message: "besar harapanku untuk kamu bisa memaafkan dan membuka hati lagi untukku lagi yaa, aku yang sekarang ini menoba lebih baik dari aku yang kemarin ♡",
    subMessage: "dari hatiku untukmu, dan aku janji akan berubah menjadi lebih baik lagi untuk kamu. ♡",
    date: "16 Agustus 2026",
    photos: [
      { src: "/images/last01.jpeg", alt: "kita jalan jalan lagii yuu" },
      { src: "/images/last02.jpeg", alt: "kita ke tempat baru lagii yuu" },
    ],
    video: "/video/closingvideo.mp4", // "/video/final.mp4" — optional, leave empty to skip
    closingLine: "kita sama-sama lagi yuk ♡",
  },
};
