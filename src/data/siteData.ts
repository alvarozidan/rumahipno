export const site = {
    name            : "Rumahipno",
    tagline         : "Hipnoterapi & Konseling",
    practitioner    : "Babe Aries",
    whatsapp        : "6281328881482",   
    waMessage       : "Halo Babe Aries, saya ingin konsultasi hipnoterapi.",
    address         : "Perumahan Manggisan Indah, Blok G3, RT 005/RW 006, Kelurahan Mudal, Kecamatan Mojotengah, Kabupaten Wonosobo, Jawa Tengah.",
    phoneDisplay    : "0813-2888-1482",
    hours           : [
        { days: "Senin - Jumat", time: "16.00 - 21.00 WIB" },
        { days: "Sabtu - Ahad", time: "08.00 - 21.00 WIB" },
    ],
    socials         : [
        { label: "Instagram", href: "https://www.instagram.com/rumahhipno_wsb?dmpr=ZDNlZDc0MzIxNw==" },
        { label: "Youtube", href: "https://www.youtube.com/@rumahipno_wsb" },
    ],
};

export const waLink = (msg: string = site.waMessage) => 
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const navLinks = [
    { label: "Tentang", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Dokumentasi", href: "#dokumentasi" },
    { label: "Alur", href: "#alur" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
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
    icon: string;
    title: string;
    tone: Tone;
    tags: string[];
    note: string;
}[] = [
    {
        icon: "smile",
        title: "Kesehatan Mental & Emosional",
        tone: "white",
        tags: ["Cemas", "Stres", "Trauma", "Pengelolaan Emosi"],
        note: "Bukan pengganti diagnosis dokter atau psikiater.",
    },
    {
        icon: "sprout",
        title: "Pengembangan Diri & Habit",
        tone: "cream",
        tags: ["Percaya diri", "Fokus", "Kebiasaan buruk", "Mental block"],
        note: "Cocok untuk perubahan kebiasaan yang ingin Anda bangun.",
    },
    {
        icon: "bulb",
        title: "Belajar & Produktivitas",
        tone: "lavender",
        tags: ["Motivasi belajar", "Konsentrasi", "Manajemen waktu"],
        note: "Untuk pelajar, mahasiswa, maupun pekerja.",
    },
    {
        icon: "users",
        title: "Anak, Remaja & Keluarga",
        tone: "gray",
        tags: ["Hipnoterapi Anak", "Remaja", "Konseling", "Layanan Keluarga"],
        note: "Untuk anak dan remaja, pendampingan orang tua dianjurkan.",
    },
];

export const speakerServices: typeof services = [
    {
        icon: "users",
        title: "Narasumber Parenting",
        tone: "white",
        tags: ["Pola asuh", "Komunikasi orang tua & anak", "Keluarga harmonis"],
        note: "Untuk sekolah, komunitas, dan instansi.",
    },
    {
        icon: "megaphone",
        title: "Motivator",
        tone: "cream",
        tags: ["Motivasi siswa", "Motivasi karyawan", "Mental positif"],
        note: "Sesi inspiratif untuk sekolah, kantor, dan komunitas.",
    },
    {
        icon: "headset",
        title: "Customer Service Trainer",
        tone: "lavender",
        tags: ["Pelayanan prima", "Komunikasi efektif", "Etika kerja"],
        note: "Pelatihan untuk tim yang berhadapan langsung dengan pelanggan.",
    },
    {
        icon: "mic",
        title: "Public Speaking Trainer",
        tone: "gray",
        tags: ["Percaya diri tampil", "Teknik berbicara", "Mengatasi gugup"],
        note: "Bisa untuk pelajar, guru, maupun karyawan.",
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
    { src: "/events/event-2.jpg", title: "Seminar Parenting",          category: "Motivator" },
    { src: "/events/event-3.jpg", title: "Pelatihan Customer Service", category: "Customer Service" },
    { src: "/events/event-4.jpg", title: "Workshop Public Speaking",   category: "Public Speaking" },
    { src: "/events/event-5.jpg", title: "Talkshow Keluarga",          category: "Parenting" },
    { src: "/events/event-6.jpg", title: "Pelatihan Tim",              category: "Motivator" },
];