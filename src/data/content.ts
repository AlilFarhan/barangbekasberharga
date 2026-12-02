export const BRAND_NAME = 'Barang Bekas Barang Berharga';
export const WHATSAPP_NUMBER = '6281200000000';

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_zero_waste_living_1796185438524.jpg';

export interface ImpactStat {
  value: string;
  label: string;
  context: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '12.500+ kg',
    label: 'Sampah Terkurangi',
    context: 'Akumulasi komunitas sejak 2023',
  },
  {
    value: '1.200+',
    label: 'Peserta Edukasi',
    context: 'Workshop daring & tatap muka',
  },
  {
    value: '85+',
    label: 'Rumah & UMKM',
    context: 'Lulus program pendampingan 30 hari',
  },
];

export interface CampaignPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  actionTip: string;
}

export const CAMPAIGN_PILLARS: CampaignPillar[] = [
  {
    number: '01',
    title: 'Refuse & Reduce',
    subtitle: 'Menolak dari Sumbernya',
    description:
      'Menghentikan aliran sampah sekali pakai sebelum masuk ke rumah—mulai dari kantong kresek, sedotan, hingga kemasan sachet harian.',
    actionTip: 'Mulai dengan 1 kebiasaan konsisten setiap minggu.',
  },
  {
    number: '02',
    title: 'Upcycle & Repurpose',
    subtitle: 'Pemanfaatan Barang Bekas',
    description:
      'Mengubah minyak jelantah, botol kaca, kain perca, kardus, dan wadah bekas menjadi perlengkapan rumah tangga estetik dan bernilai tinggi.',
    actionTip: 'Perpanjang usia benda minimal 2–3 kali siklus pakai.',
  },
  {
    number: '03',
    title: 'Circular Living',
    subtitle: 'Produk Lokal & Kompos Alami',
    description:
      'Memilih produk harian berbahan alami seperti bambu, lerak, dan katun organik serta mengembalikan sisa dapur ke tanah melalui kompos.',
    actionTip: 'Sisa organik menyumbang hingga 60% sampah rumah tangga.',
  },
];

export interface ZeroWasteHabit {
  id: string;
  label: string;
  shortDesc: string;
  annualKg: number;
  annualItems: number;
  annualCo2Kg: number;
}

export const ZERO_WASTE_HABITS: ZeroWasteHabit[] = [
  {
    id: 'tumbler',
    label: 'Membawa Tumbler Minum',
    shortDesc: 'Mengganti air minum kemasan & gelas plastik harian',
    annualKg: 14.6,
    annualItems: 365,
    annualCo2Kg: 30.2,
  },
  {
    id: 'totebag',
    label: 'Tas Belanja Kain & Jaring',
    shortDesc: 'Menolak kantong kresek di pasar, minimarket, & belanja online',
    annualKg: 8.4,
    annualItems: 420,
    annualCo2Kg: 15.8,
  },
  {
    id: 'compost',
    label: 'Kompos Sisa Makanan Dapur',
    shortDesc: 'Mengolah kulit buah, potongan sayur, & ampas kopi di rumah',
    annualKg: 96.0,
    annualItems: 180,
    annualCo2Kg: 74.5,
  },
  {
    id: 'cutlery',
    label: 'Wadah & Alat Makan Sendiri',
    shortDesc: 'Bawa kotak makan dan sendok bambu saat jajan atau bungkus',
    annualKg: 11.2,
    annualItems: 280,
    annualCo2Kg: 21.4,
  },
  {
    id: 'refill',
    label: 'Sabun Lerak & Isi Ulang',
    shortDesc: 'Mengganti botol sabun cair dan deterjen plastik sekali pakai',
    annualKg: 6.8,
    annualItems: 24,
    annualCo2Kg: 12.1,
  },
  {
    id: 'upcycle',
    label: 'Upcycling Jelantah & Barang Bekas',
    shortDesc: 'Mengolah minyak jelantah, toples kaca, & kain lama jadi benda bernilai',
    annualKg: 9.5,
    annualItems: 60,
    annualCo2Kg: 18.6,
  },
];

export type GuideCategory =
  | 'Semua'
  | 'Panduan Pemula'
  | 'Kreasi Barang Bekas'
  | 'Kompos Rumah Tangga';

export const GUIDE_CATEGORIES: GuideCategory[] = [
  'Semua',
  'Panduan Pemula',
  'Kreasi Barang Bekas',
  'Kompos Rumah Tangga',
];

export interface EducationGuide {
  id: string;
  category: Exclude<GuideCategory, 'Semua'>;
  readTime: string;
  difficulty: string;
  title: string;
  summary: string;
  impactNote: string;
  materials: string[];
  steps: string[];
  proTip: string;
}

export const EDUCATION_GUIDES: EducationGuide[] = [
  {
    id: 'audit-sampah-7-hari',
    category: 'Panduan Pemula',
    readTime: '5 menit baca',
    difficulty: 'Pemula',
    title: 'Audit Sampah 7 Hari: Cara Memulai Tanpa Stres',
    summary:
      'Kenali 3 jenis sampah terbesar di rumahmu sebelum membeli barang eco baru agar perubahan terasa ringan dan tepat sasaran.',
    impactNote: 'Rata-rata keluarga berhasil memangkas 35% sampah plastik di bulan pertama.',
    materials: [
      'Buku catatan kecil atau catatan di ponsel',
      '3 wadah terpisah sementara (Organik, Daur Ulang, Residu)',
      'Timbangan dapur sederhana (opsional)',
    ],
    steps: [
      'Kumpulkan sampah harian rumah selama 7 hari normal tanpa mengubah kebiasaan dulu agar datanya jujur.',
      'Kelompokkan sampah ke dalam 3 kategori: sisa makanan/dapur, plastik/kertas/kaca bersih, serta residu (tisu, sachet multilayer).',
      'Catat 3 jenis sampah yang paling sering muncul di tempat sampahmu (misalnya botol minuman, kresek sayur, atau sisa sayur).',
      'Pilih cukup 1 kebiasaan pengganti untuk 2 minggu pertama—misalnya selalu menyimpan tas jaring di jok motor atau tas kerja.',
      'Evaluasi ulang di hari ke-30 lalu tambahkan 1 kebiasaan baru secara bertahap.',
    ],
    proTip:
      'Gaya hidup minim sampah bukan soal kesempurnaan instan. Habiskan dulu produk yang sudah ada di rumah sebelum beralih ke versi ramah lingkungan.',
  },
  {
    id: 'pot-self-watering-botol',
    category: 'Kreasi Barang Bekas',
    readTime: '7 menit baca',
    difficulty: 'Mudah',
    title: 'Pot Self-Watering dari Botol Bekas & Sumbu Kain',
    summary:
      'Ubah botol air mineral 1,5L dan potongan kaos bekas menjadi pot tanaman herba dapur yang menyiram otomatis hingga 5 hari.',
    impactNote: 'Mengalihkan botol PET dari TPA sekaligus menumbuhkan daun bawang atau kemangi sendiri.',
    materials: [
      '1 botol plastik 1,5 liter bekas (bersih dan kering)',
      'Potongan kain katun atau kaos lama ukuran 3 × 20 cm',
      'Cutter / gunting tajam & paku hangat untuk melubangi tutup',
      'Media tanam (tanah + kompos) dan bibit kemangi / mint',
    ],
    steps: [
      'Potong botol plastik menjadi dua bagian secara melingkar sekitar sepertiga dari bagian atas.',
      'Buat lubang kecil berdiameter 1 cm di tengah tutup botol, lalu masukkan potongan kain katun agar menjuntai ke kedua sisi sebagai sumbu air.',
      'Balik bagian atas botol (yang bertutup) dan letakkan di atas bagian bawah botol yang berfungsi sebagai penampung air.',
      'Isi penampung bawah dengan air bersih hingga menyentuh ujung bawah sumbu kain.',
      'Masukkan media tanam dan bibit tanaman ke bagian corong atas, lalu siram ringan sekali dari atas untuk memulai kapilaritas.',
    ],
    proTip:
      'Lapisi bagian luar botol dengan anyaman tali goni atau cat akrilik matte warna tanah agar tampil estetik di ambang jendela dapur.',
  },
  {
    id: 'kompos-takakura-apartemen',
    category: 'Kompos Rumah Tangga',
    readTime: '6 menit baca',
    difficulty: 'Menengah',
    title: 'Kompos Takakura untuk Rumah Sempit & Apartemen',
    summary:
      'Metode pengomposan aerob asal Surabaya–Jepang yang bersih, ringkas, tidak berbau busuk, dan aman diletakkan di balkon atau dapur.',
    impactNote: 'Mengolah hingga 1,5 kg sisa dapur setiap minggu menjadi pupuk organik kaya nutrisi.',
    materials: [
      'Keranjang berongga (rotan/plastik) + kardus pelapis dinding dalam',
      '2 bantalan sekam bakar sebagai penyerap kelembapan',
      'Starter kompos matang (bibit mikroorganisme) 3–5 kg',
      'Kain penutup bernapas (katun/blacu) dan sekop tangan',
    ],
    steps: [
      'Lapisi dinding bagian dalam keranjang dengan kardus, letakkan satu bantalan sekam di dasar, lalu tuang starter kompos hingga setengah keranjang.',
      'Cacah sisa sayur, kulit buah, dan ampas teh/kopi seukuran 1–2 cm agar mikroba lebih cepat menguraikan bahan.',
      'Buat lubang di tengah media starter, masukkan cacahan sisa dapur, aduk rata, lalu tutup kembali dengan media starter.',
      'Letakkan bantalan sekam kedua di permukaan dan tutup rapat keranjang dengan kain katun agar lalat tidak masuk.',
      'Aduk 2–3 hari sekali; pastikan media terasa lembap seperti spons diperas (tidak becek dan tidak terlalu kering).',
    ],
    proTip:
      'Hindari memasukkan tulang besar, minyak goreng berlebih, dan sisa daging di tahap awal agar komposter tetap segar beraroma tanah hutan.',
  },
  {
    id: 'tas-belanja-kaos-bekas',
    category: 'Kreasi Barang Bekas',
    readTime: '4 menit baca',
    difficulty: 'Sangat Mudah',
    title: 'Mengubah Kaos Lama Menjadi Tas Belanja Tanpa Jahit',
    summary:
      'Punya kaos katun lama yang melar atau pudar? Dalam 10 menit dan hanya bermodal gunting, ubah menjadi tas pasar yang kuat.',
    impactNote: 'Menyelamatkan limbah tekstil dan menggantikan ratusan kantong plastik sekali pakai.',
    materials: [
      '1 kaos katun bekas (lebih tebal lebih kuat)',
      'Gunting kain tajam',
      'Kapur jahit atau pensil untuk menandai garis potong',
    ],
    steps: [
      'Ratakan kaos di permukaan datar, lalu gunting kedua lengan kaos mengikuti garis jahitan bahu.',
      'Perdalam bagian kerah leher membentuk huruf U untuk menjadi bukaan atas tas.',
      'Balik kaos (bagian dalam di luar), lalu gunting tepi bawah kaos membentuk rumbai-rumbai selebar 2 cm dengan panjang 7–8 cm.',
      'Ikat mati setiap pasang rumbai depan dan belakang secara berurutan, lalu lakukan simpul silang dengan rumbai sebelahnya agar tidak ada celah.',
      'Balik kembali kaos ke sisi luar; tas belanja katun siap dipakai membawa buah dan sayur!',
    ],
    proTip:
      'Jika ingin tampilan rumbai yang kasual di luar, kamu tidak perlu membalik kaos—ikat langsung rumbai di bagian luar bawah tas.',
  },
  {
    id: 'eco-enzyme-kulit-buah',
    category: 'Kompos Rumah Tangga',
    readTime: '8 menit baca',
    difficulty: 'Mudah',
    title: 'Eco-Enzyme dari Kulit Buah: Pembersih Alami Serbaguna',
    summary:
      'Fermentasi kulit jeruk, nanas, dan apel selama 90 hari menjadi cairan pembersih lantai, pencuci buah, dan pupuk cair alami.',
    impactNote: 'Memanfaatkan 100% kulit buah dapur sekaligus mengurangi bahan kimia pembersih sintetis.',
    materials: [
      'Wadah plastik bermulut lebar dengan tutup ulir (bukan kaca)',
      '1 bagian molase / gula merah aren (misal 100 gram)',
      '3 bagian kulit buah segar tanpa busuk (300 gram)',
      '10 bagian air bersih (1 liter)',
    ],
    steps: [
      'Larutkan gula merah atau molase ke dalam air di dalam wadah hingga merata, sisakan minimal 30% ruang udara kosong di wadah.',
      'Potong kecil kulit buah segar (kulit jeruk, lemon, nanas, atau pepaya memberi aroma paling segar) lalu masukkan ke wadah.',
      'Tutup rapat dan beri label tanggal pembuatan serta jadwal panen (90 hari kemudian).',
      'Pada 2 minggu pertama, buka tutup wadah sebentar setiap 1–2 hari untuk melepaskan gas fermentasi.',
      'Setelah 90 hari, saring cairan berwarna cokelat keemasan beraroma asam segar—simpan di botol isi ulang, dan ampasnya bisa jadi kompos.',
    ],
    proTip:
      'Gunakan perbandingan 1 tutup botol eco-enzyme untuk 1 ember air saat mengepel lantai agar rumah wangi segar alami dan bebas residu kimia.',
  },
  {
    id: 'kit-harian-pekerja-kota',
    category: 'Panduan Pemula',
    readTime: '5 menit baca',
    difficulty: 'Pemula',
    title: 'Kit Harian Zero Waste untuk Pekerja & Mahasiswa',
    summary:
      'Checklist 5 benda ringkas berbobot ringan di dalam tas harian yang otomatis memangkas 80% sampah sekali pakai di luar rumah.',
    impactNote: 'Menghindari lebih dari 600 item kemasan sekali pakai per orang setiap tahunnya.',
    materials: [
      'Tumbler minum 500ml yang tidak bocor',
      'Set alat makan bambu + sedotan stainless dalam pouch',
      '1 tas jaring katun lipat (ukuran saku)',
      'Saputangan katun sebagai pengganti tisu kertas',
      'Kotak makan lipat silikon atau stainless ringan',
    ],
    steps: [
      'Pilih tas kerja atau ransel yang punya satu kompartemen khusus untuk kit minim sampah agar tidak tertinggal.',
      'Isi ulang tumbler sebelum berangkat dan manfaatkan dispenser air di kantor, kampus, atau kedai kopi yang menerima tumbler.',
      'Selalu siapkan kalimat ramah saat memesan makanan: "Mas/Mbak, tanpa kantong plastik dan sendok ya, saya bawa sendiri."',
      'Bilas cepat alat makan setelah digunakan dan simpan kembali di pouch linen hingga tiba di rumah.',
      'Cuci saputangan dan tas jaring bersama cucian mingguan agar selalu higienis dan siap pakai.',
    ],
    proTip:
      'Banyak kedai kopi lokal di Indonesia memberikan potongan Rp 2.000–Rp 5.000 setiap kali kamu membawa tumbler sendiri—hemat sampah sekaligus hemat biaya!',
  },
];

export interface EcoProduct {
  id: string;
  name: string;
  price: number;
  ecoLabel: string;
  originNote: string;
  description: string;
  imageUrl?: string;
  visualType?: 'photo' | 'svg-toothbrush';
}

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'lilin-aromaterapi-jelantah',
    name: 'Minyak Jelantah Jadi Lilin Aromaterapi Mewah',
    price: 65000,
    ecoLabel: 'Upcycled Premium',
    originNote: 'Minyak Jelantah Murni · Lavender & Sereh',
    description:
      'Lilin aromaterapi mewah dalam jar kaca amber dengan tutup kayu alami, diolah dari minyak jelantah tersaring dan minyak atsiri murni. Harum menenangkan tanpa bau gorengan.',
    imageUrl: '/src/assets/images/product_jelantah_candle_1796187266103.jpg',
    visualType: 'photo',
  },
  {
    id: 'alat-makan-bambu',
    name: 'Set Alat Makan Bambu & Sedotan Stainless',
    price: 45000,
    ecoLabel: '100% Biodegradable',
    originNote: 'Pengrajin Bambu Tasikmalaya',
    description:
      'Sendok, garpu, sumpit bambu halus, sedotan stainless, sikat pembersih, dan pouch linen yang ringkas dibawa harian.',
    imageUrl: '/src/assets/images/product_bamboo_cutlery_1796185439053.jpg',
    visualType: 'photo',
  },
  {
    id: 'sabun-lerak-500ml',
    name: 'Sabun Lerak Alami Cair Serbaguna 500ml',
    price: 38000,
    ecoLabel: 'Alami Tanpa SLS',
    originNote: 'Ekstrak Buah Lerak Jawa',
    description:
      'Pembersih alami lembut untuk piring, pakaian batik, hingga lantai. Aman bagi kulit sensitif dan air limbah rumah.',
    imageUrl: '/src/assets/images/product_lerak_soap_1796185441825.jpg',
    visualType: 'photo',
  },
  {
    id: 'tas-jaring-katun',
    name: 'Tas Belanja Jaring Katun Organik (Reusable)',
    price: 32000,
    ecoLabel: 'Katun Organik',
    originNote: 'Tenun Lokal Tanpa Pemutih',
    description:
      'Elastis, kuat menahan beban hingga 8 kg, mudah dicuci, dan bisa dilipat sekecil genggaman untuk belanja ke pasar.',
    imageUrl: '/src/assets/images/product_cotton_mesh_bag_1796185441789.jpg',
    visualType: 'photo',
  },
  {
    id: 'sikat-gigi-bambu',
    name: 'Sikat Gigi Bambu Biodegradable (Isi 4)',
    price: 40000,
    ecoLabel: 'Bebas Plastik',
    originNote: 'Gagang Bambu Moso Alami',
    description:
      'Paket hemat 4 sikat gigi ergonomis dengan bulu lembut charcoal-infused. Gagang bambu dapat dikomposkan setelah habis pakai.',
    visualType: 'svg-toothbrush',
  },
  {
    id: 'komposter-takakura',
    name: 'Komposter Takakura Rumahan Starter Kit',
    price: 145000,
    ecoLabel: 'Paket Lengkap',
    originNote: 'Keranjang Anyam & Starter Aktif',
    description:
      'Solusi mengompos dapur bebas bau untuk rumah maupun apartemen. Termasuk keranjang anyam, bantalan sekam, starter, & buku panduan.',
    imageUrl: '/src/assets/images/product_takakura_composter_1796185440350.jpg',
    visualType: 'photo',
  },
  {
    id: 'beeswax-food-wrap',
    name: 'Beeswax Food Wrap (Pengganti Plastik Wrapping)',
    price: 55000,
    ecoLabel: 'Dapat Dipakai Ulang',
    originNote: 'Lilin Lebah Nusantara · Isi 3 Ukuran',
    description:
      'Pembungkus makanan katun berlapis lilin lebah alami untuk menutup mangkuk, buah potong, dan roti. Tahan hingga 1 tahun.',
    imageUrl: '/src/assets/images/product_beeswax_wrap_1796185445431.jpg',
    visualType: 'photo',
  },
];

export interface ConsultationPackage {
  id: string;
  title: string;
  duration: string;
  priceLabel: string;
  description: string;
  deliverables: string[];
  botPrompt: string;
}

export const CONSULTATION_PACKAGES: ConsultationPackage[] = [
  {
    id: 'privat-rumah-tangga',
    title: 'Konsultasi Zero Waste Rumah Tangga',
    duration: 'Langsung via Bot Lestari · 24 Jam',
    priceLabel: 'Gratis di Bot',
    description:
      'Panduan audit sampah harian keluarga, penataan sudut pilah & kompos dapur, serta peta jalan praktis 30 hari yang realistis langsung bersama Bot Lestari.',
    deliverables: [
      'Audit pola sampah dapur & belanja rumah tangga secara interaktif',
      'Rekomendasi substitusi hemat biaya & ide olah minyak jelantah',
      'Rencana langkah 30 hari yang bisa disesuaikan kapan saja di chat',
    ],
    botPrompt:
      'Halo Lestari, saya ingin mulai Konsultasi Zero Waste Rumah Tangga. Tolong bantu audit sampah harian dan buatkan rencana 30 hari yang realistis untuk keluarga saya.',
  },
  {
    id: 'intensif-komunitas-bisnis',
    title: 'Konsultasi Upcycling & UMKM Ramah Lingkungan',
    duration: 'Langsung via Bot Lestari · Interaktif',
    priceLabel: 'Tersedia di Bot',
    description:
      'Perancangan sistem pilah sampah operasional, substitusi kemasan ramah lingkungan, dan ide produk upcycling bernilai jual bagi sekolah, kafe, dan UMKM.',
    deliverables: [
      'Evaluasi alur kemasan & limbah operasional harian usaha',
      'Strategi pengolahan barang bekas & minyak jelantah bernilai tambah',
      'Checklist transisi bertahap ramah anggaran untuk tim atau komunitas',
    ],
    botPrompt:
      'Halo Lestari, saya ingin konsultasi Upcycling & UMKM Ramah Lingkungan. Tolong bantu merancang sistem pilah sampah dan ide pengolahan barang bekas yang bernilai jual.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'mahal',
    question: 'Apakah hidup minim sampah itu mahal?',
    answer:
      'Tidak sama sekali. Prinsip utamanya adalah menggunakan semaksimal mungkin apa yang sudah kamu miliki di rumah—seperti botol minum lama, toples selai bekas untuk bumbu dapur, atau mengolah minyak jelantah menjadi lilin aromaterapi. Produk eco justru lebih hemat dalam jangka panjang karena dipakai berulang kali.',
  },
  {
    id: 'mulai-barang-bekas',
    question: 'Bagaimana cara mulai mengolah barang bekas di rumah?',
    answer:
      'Mulailah dari barang yang paling sering terkumpul di rumahmu, misalnya minyak jelantah, botol kaca, kardus pengiriman, atau kaos lama. Bersihkan atau saring terlebih dahulu, lalu pilih 1 proyek sederhana yang memang berguna—seperti lilin aromaterapi jelantah, pot herba dapur, atau tas belanja tanpa jahit.',
  },
  {
    id: 'kompos-rumah-kecil',
    question: 'Apakah mengompos di rumah kecil atau apartemen akan menimbulkan bau?',
    answer:
      'Jika menggunakan metode aerob seperti Komposter Takakura dengan perbandingan bahan cokelat (sekam/daun kering/kardus cacah) dan bahan hijau (sisa sayur/buah) yang seimbang, kompos tidak akan berbau busuk melainkan beraroma seperti tanah basah yang segar dan tidak mengundang belatung.',
  },
  {
    id: 'konsultasi-bot',
    question: 'Bagaimana cara berkonsultasi zero waste di Barang Bekas Barang Berharga?',
    answer:
      'Seluruh layanan konsultasi dilakukan langsung melalui Chatbot Asisten Lestari di pojok kanan bawah atau lewat bagian Konsultasi Bot. Kamu tidak perlu mengisi formulir atau berpindah ke WhatsApp—cukup pilih topik atau ketik pertanyaanmu dan dapatkan panduan langkah demi langkah secara instan.',
  },
];

export const CHAT_QUICK_PROMPTS: string[] = [
  'Cara mengolah minyak jelantah jadi lilin aromaterapi mewah?',
  'Mulai konsultasi zero waste untuk rumah tangga dari nol',
  'Ide kreasi barang bekas bernilai jual tinggi',
  'Rekomendasi produk eco & promo diskon Toko Hijau',
];
