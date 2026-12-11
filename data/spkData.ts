export interface CareerPreview {
  rank: string;
  role: string;
  score: number; // skala 0.00 - 1.00
  isTop?: boolean;
}

export interface CriteriaWeight {
  label: string;
  percentage: number;
}

export const HERO_PREVIEW_DATA: CareerPreview[] = [
  { rank: "01", role: "Frontend Developer", score: 0.884, isTop: true },
  { rank: "02", role: "Backend Developer", score: 0.812 },
  { rank: "03", role: "Full Stack Developer", score: 0.765 },
  { rank: "04", role: "Quality Assurance", score: 0.710 },
];

export const CRITERIA_WEIGHTS: CriteriaWeight[] = [
  { label: "MINAT", percentage: 45 },
  { label: "POTENSI", percentage: 30 },
  { label: "SOFT SKILL", percentage: 25 },
];

export interface CareerPath {
  id: string;
  code: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface CriterionDetail {
  code: string;
  name: string;
  weight: number;
  description: string;
  scaleNote: string;
  isPrimary?: boolean;
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "frontend",
    code: "01",
    title: "Frontend Developer",
    summary:
      "Merancang dan membangun antarmuka pengguna yang interaktif, responsif, dan berfokus pada pengalaman visual.",
    focusAreas: ["UI/UX Implementation", "State Management", "Web Accessibility & Performance"],
  },
  {
    id: "backend",
    code: "02",
    title: "Backend Developer",
    summary:
      "Mengelola arsitektur server, basis data, API, serta logika bisnis untuk memastikan skalabilitas dan keamanan sistem.",
    focusAreas: ["REST/GraphQL API", "Database Design", "Authentication & Security"],
  },
  {
    id: "fullstack",
    code: "03",
    title: "Full Stack Developer",
    summary:
      "Menguasai pengembangan aplikasi secara menyeluruh dari sisi antarmuka hingga infrastruktur server dan basis data.",
    focusAreas: ["End-to-End Architecture", "System Integration", "Deployment & CI/CD"],
  },
  {
    id: "qa",
    code: "04",
    title: "Quality Assurance",
    summary:
      "Memastikan kualitas perangkat lunak melalui pengujian sistematis, otomasi tes, dan deteksi celah sejak dini.",
    focusAreas: ["Manual & Automated Testing", "Test Case Design", "Bug Tracking & Verification"],
  },
  {
    id: "system-analyst",
    code: "05",
    title: "System Analyst",
    summary:
      "Menjembatani kebutuhan bisnis dengan solusi teknis melalui pemodelan sistem dan perancangan spesifikasi perangkat lunak.",
    focusAreas: ["Requirement Gathering", "UML & System Modeling", "Technical Documentation"],
  },
];

export const CRITERIA_DETAILS: CriterionDetail[] = [
  {
    code: "KRITERIA 01",
    name: "Minat",
    weight: 45,
    description:
      "Mengukur ketertarikan intrinsik terhadap aktivitas spesifik dalam pengembangan perangkat lunak, mulai dari eksplorasi antarmuka hingga pemrosesan data.",
    scaleNote: "Skala Likert 1–5 (Kuesioner Preferensi)",
    isPrimary: true,
  },
  {
    code: "KRITERIA 02",
    name: "Potensi",
    weight: 30,
    description:
      "Merefleksikan kecenderungan penguasaan dasar teknis dan adaptasi terhadap peran.",
    scaleNote: "Skala 1–5 (Asesmen Dasar)",
  },
  {
    code: "KRITERIA 03",
    name: "Soft Skill",
    weight: 25,
    description:
      "Mengevaluasi komunikasi, pemecahan masalah, dan kolaborasi lintas tim.",
    scaleNote: "Skala 1–5 (Studi Kasus)",
  },
];

export interface SystemStep {
  number: string;
  title: string;
  description: string;
}

export interface SawRankingPreview {
  rank: string;
  role: string;
  subtitle: string;
  score: number;
  isTop?: boolean;
}

export const SYSTEM_STEPS: SystemStep[] = [
  {
    number: "01",
    title: "Isi Penilaian Diri",
    description:
      "Lengkapi kuesioner objektif mengenai preferensi kerja dan pengalaman teknis Anda.",
  },
  {
    number: "02",
    title: "Penilaian Kriteria",
    description:
      "Sistem memetakan skor pada setiap kriteria utama: Minat, Potensi, dan Soft Skill.",
  },
  {
    number: "03",
    title: "Perhitungan Metode SAW",
    description:
      "Matriks keputusan dinormalisasi dan dikalikan dengan bobot kriteria masing-masing.",
  },
  {
    number: "04",
    title: "Hasil Rekomendasi Karier",
    description:
      "Dapatkan peringkat jalur karier beserta profil spesialisasi yang paling sesuai.",
  },
];

export const SAW_RANKING_PREVIEW: SawRankingPreview[] = [
  {
    rank: "01",
    role: "Frontend Developer",
    subtitle: "Kesesuaian tertinggi pada aspek Minat & UI/UX",
    score: 0.884,
    isTop: true,
  },
  {
    rank: "02",
    role: "Backend Developer",
    subtitle: "Kesesuaian kuat pada logika & pemrosesan data",
    score: 0.812,
  },
  {
    rank: "03",
    role: "Full Stack Developer",
    subtitle: "Keseimbangan skor lintas seluruh kriteria",
    score: 0.765,
  },
];