export const site = {
    name            : "Rumahipno",
    tagline         : "Hipnoterapi & Konseling",
    practitioner    : "Babe Aries",
    whatsapp        : "628995482831",   
    waMessage       : "Halo Babe Aries, saya ingin konsultasi hipnoterapi.",
    address         : "Distrik Istana Dalam",
    phoneDisplay    : "0899-5482-831",
    hours           : "Senin - Sabtu, 09.00 - 17.00 WIB",
    socials         : [
        { label: "Instagram", href: "https://www.instagram.com/zidane.roal?hvrq=czRuYXpheHRsejl0" },
        { label: "Facebook", href: "https://www.facebook.com/share/19kyrwTrZX" },
        { label: "Youtube", href: "https://youtube.com/@tirtapengpengpeng?si=eOrp73jvs93xsXUL" },
    ],
};

export const waLink = (msg: string = site.waMessage) => 
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const navLinks = [
    { label: "Tentang", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Alur", href: "#alur" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
    { label: "Dokumentasi", href: "#dokumentasi" },
];

export const heroTrust = ["Sesi privat & rahasia", "Tanpa obat-obatan"];

export const aboutCards = [
    {
        icon    : "shield",
        title   : "Kerahasiaan Klien",
        desc    : "Cerita dan data pribadimu dijaga penuh. Sesi berlangsung privat dan aman.",
    },
    {
        icon    : "leaf",
        title   : "Tanpa Obat-obatan",
        desc    : "Pendekatan alami yang bekerja lewat relaksasi dan sugesti positif.",
    },
    {
        icon    : "heart",
        title   : "Pendekatan Empatik",
        desc    : "Didampingi dengan sabar, tanpa menghakimi, di setiap langkah sesi.",
    },
];

export type Tone = "white" | "cream" | "lavender" | "gray";

export const services: {
    icon    : string;
    title   : string;
    tone    : Tone;
    tags    : string[];
    note    : string;
}[] = [
    {
        icon    : "smile",
        title   : "Kesehatan Mental & Emosional",
        tone    : "white",
        tags    : ["Cemas", "Stres", "Trauma", "Pengelolaan Emosi"],
        note    : "Bukan pengganti diagnosis dokter atau psikiater.",
    },
    {
        icon    : "sprout",
        title   : "Pengembangan Diri & Habit",
        tone    : "cream",
        tags    : ["Percaya diri", "Fokus", "Kebiasaan buruk", "Public Speaking"],
        note    : "Cocok untuk perubahan kebiasaan yang ingin anda bangun.",
    },
    {
        icon    : "bulb",
        title   : "Motivasi & Edukasi",
        tone    : "lavender",
        tags    : ["Motivasi", "Belajar", "Mental block", "Pengembangan diri"],
        note    : "Untuk pelajar, mahasiswa, maupun pekerja",
    },
    {
        icon    : "users",
        title   : "Layanan Khusus",
        tone    : "gray",
        tags    : ["Anak & Remaja", "Konseling", "Hipnoterapi Anak", "Layanan Keluarga"],
        note    : "Untuk anak dan remaja, pendampingan orang tua dianjurkan.",
    },
];

export const steps = [
    { no: "01", title: "Chat WhatsApp", desc: "Ceritakan singkat kebutuhan Anda lewat WhatsApp." },
    { no: "02", title: "Atur Jadwal", desc: "Pilih waktu yang nyaman untukmu." },
    { no: "03", title: "Sesi Terapi", desc: "Sesi berlangsung santai, privat, dan terarah." },
    { no: "04", title: "Evaluasi", desc: "Tinjau progres dan tentukan langkah berikutnya." },
];

export const faqs = [
    {
        q: "Apakah saya akan hilang kesadaran saat dihipnoterapi?",
        a: "Tidak. Anda tetap sadar dan mendengar suara terapis. Kondisinya mirip rileks yang sangat dalam, dan Anda tetap memegang kendali penuh.",
    },
    {
        q: "Berapa kali sesi yang dibutuhkan?",
        a: "Tergantung kebutuhan dan kondisi tiap orang. Banyak yang merasakan perubahan di beberapa sesi awa, dan akan didiskusikan saat konsultasi.",
    },
    {
        q: "Apakah hipnoterapi aman untuk anak-anak?",
        a: "Aman bila dilakukan oleh pendekatan yang tepat dan pendampingan orang tua. Pendekatannya disesuaikan dengan usia anak.",
    },
];

export const eventServices = [
    { icon:"users",     title: "Narasumber Parenting",      desc: "Berbagi wawasan pola asuh dan komunikasi orang tua dengan anak." },
    { icon:"megaphone", title: "Motivator",                 desc: "Sesi inspiratif untuk membangkitkan semangat dan mental positif." },
    { icon:"headset",   title: "Customer Service Trainer",  desc: "Pelatihan pelayanan prima dan komunikasi efektif dengan pelanggan." },
    { icon:"mic",       title: "Public Speaking Trainer",   desc: "Latihan berbicara di depan umum agar tampil percaya diri." },
];

export const eventGallery = [
    { src: "/events/event-1.jpg", title: "Seminar Parenting",          category: "Parenting" },
    { src: "/events/event-1.jpg", title: "Seminar Parenting",          category: "Motivator" },
    { src: "/events/event-1.jpg", title: "Pelatihan Customer Service", category: "Customer Service" },
    { src: "/events/event-1.jpg", title: "Workshop Public Speaking",   category: "Public Speaking" },
    { src: "/events/event-1.jpg", title: "Talkshow Keluarga",          category: "Parenting" },
    { src: "/events/event-1.jpg", title: "Pelatihan Tim",              category: "Motivator" },
];