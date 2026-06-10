import { PlanetData, Question } from './types';

export const SOLAR_SYSTEM_DATA: PlanetData[] = [
  {
    id: 'sun',
    name: 'Matahari',
    englishName: 'Sun',
    type: 'bintang',
    distanceFromSun: '0 km (Pusat)',
    distanceValue: 0,
    diameter: '1.392.700 km (109x Bumi)',
    diameterValue: 40,
    rotationPeriod: '25-35 Hari Bumi',
    revolutionPeriod: 'N/A',
    temperature: 'Inti: ~15 Juta °C, Permukaan: ~6.000 °C',
    gravity: '274 m/s² (28x Bumi)',
    satellitesCount: 8,
    satellites: ['Mengorbit seluruh planet', 'asteroid', 'komet', 'dan benda langit lainnya'],
    funFact: 'Matahari menghasilkan energi melalui fusi nuklir hidrogen menjadi helium di dalam intinya.',
    description: 'Bintang pusat tata surya yang menyusun 99,8% massa seluruh tata surya. Memiliki tiga bagian utama: Fotosfir (lapisan cahaya/permukaan), Kromosfir (lapisan gas merah), dan Korona (lapisan luar terluar berwarna perak abu-abu yang nampak saat gerhana matahari total).',
    color: '#FDB813',
    accentColor: '#FF4500',
    atmosphereColor: 'rgba(253, 184, 19, 0.4)',
    surfaceTexture: 'sun'
  },
  {
    id: 'mercury',
    name: 'Merkurius',
    englishName: 'Mercury',
    type: 'terestrial',
    distanceFromSun: '57,9 juta km (0,39 AU)',
    distanceValue: 12,
    diameter: '4.879 km',
    diameterValue: 7,
    rotationPeriod: '59 Hari',
    revolutionPeriod: '88 Hari',
    temperature: '-180 °C (malam) sampai 430 °C (siang)',
    gravity: '3,7 m/s²',
    satellitesCount: 0,
    satellites: [],
    funFact: 'Meskipun sangat dekat dengan Matahari, Merkurius bukan planet terpanas karena tidak memiliki atmosfer untuk menahan panas.',
    description: 'Planet terkecil di Tata Surya dan yang terdekat dengan Matahari. Permukaannya sangat mirip Bulan dengan banyak kawah akibat tabrakan meteorit. Karena tidak ada eksosfer/atmosfer tebal yang melindungi planet ini, fluktuasi suhunya sangat ekstrem.',
    color: '#8A8D8F',
    accentColor: '#5E6061',
    atmosphereColor: 'rgba(138, 141, 143, 0.1)',
    surfaceTexture: 'crater'
  },
  {
    id: 'venus',
    name: 'Venus',
    englishName: 'Venus',
    type: 'terestrial',
    distanceFromSun: '108,2 juta km (0,72 AU)',
    distanceValue: 18,
    diameter: '12.104 km',
    diameterValue: 12,
    rotationPeriod: '243 Hari (Retrograde)',
    revolutionPeriod: '225 Hari',
    temperature: '~462 °C (Konstan siang/malam)',
    gravity: '8,87 m/s²',
    satellitesCount: 0,
    satellites: [],
    funFact: 'Venus berotasi ke arah berlawanan (Retrograde/searah jarum jam) dibanding kebanyakan planet lain, sehingga Matahari terbit dari Barat di planet ini.',
    description: 'Sering disebut sebagai "Kembaran Bumi" karena ukuran dan masanya yang mirip. Namun, Venus diliputi atmosfer karbon dioksida (CO₂) yang sangat tebal dengan awan asam sulfat yang memerangkap panas matahari, menimbulkan efek rumah kaca super ekstrem menjadikannya planet terpanas dalam Tata Surya. Terkenal sebagai "Bintang Fajar" atau "Bintang Kejora".',
    color: '#E3BB76',
    accentColor: '#A86F30',
    atmosphereColor: 'rgba(227, 187, 118, 0.3)',
    surfaceTexture: 'smooth'
  },
  {
    id: 'earth',
    name: 'Bumi',
    englishName: 'Earth',
    type: 'terestrial',
    distanceFromSun: '149,6 juta km (1 AU)',
    distanceValue: 25,
    diameter: '12.756 km',
    diameterValue: 13,
    rotationPeriod: '24 Jam (1 Hari)',
    revolutionPeriod: '365,25 Hari',
    temperature: '-89 °C sampai 58 °C (Rata-rata 15 °C)',
    gravity: '9,81 m/s²',
    satellitesCount: 1,
    satellites: ['Bulan (Luna)'],
    funFact: 'Satu-satunya planet di alam semesta yang diketahui saat ini yang memiliki kehidupan, air dalam bentuk cair, serta atmosfer kaya oksigen.',
    description: 'Planet tempat tinggal kita. Bumi memiliki hidrosfer (71% tertutup air) dan atmosfer pelindung yang kaya Nitrogen (78%) dan Oksigen (21%). Medan magnet Bumi (magnetosfer) yang kuat melindungi kita dari radiasi matahari yang berbahaya.',
    color: '#2B82C9',
    accentColor: '#1F5383',
    atmosphereColor: 'rgba(43, 130, 201, 0.4)',
    surfaceTexture: 'smooth'
  },
  {
    id: 'mars',
    name: 'Mars',
    englishName: 'Mars',
    type: 'terestrial',
    distanceFromSun: '227,9 juta km (1,52 AU)',
    distanceValue: 32,
    diameter: '6.792 km',
    diameterValue: 9,
    rotationPeriod: '24,6 Jam',
    revolutionPeriod: '687 Hari',
    temperature: '-143 °C sampai 35 °C (Rata-rata -63 °C)',
    gravity: '3,71 m/s²',
    satellitesCount: 2,
    satellites: ['Phobos', 'Deimos'],
    funFact: 'Mars memiliki Olympus Mons, gunung berapi terbesar dan tertinggi di Tata Surya yang tingginya mencapai 3 kali tinggi Gunung Everest.',
    description: 'Dijuluki sebagai "Planet Merah" karena tanahnya mengandung kandungan besi oksida (karat) yang tinggi. Memiliki atmosfer yang sangat tipis yang didominasi karbon dioksida. Mars menunjukkan tanda-tanda adanya air mengalir di masa lampau dan es di kutubnya.',
    color: '#C1440E',
    accentColor: '#7F2803',
    atmosphereColor: 'rgba(193, 68, 14, 0.2)',
    surfaceTexture: 'crater'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    englishName: 'Jupiter',
    type: 'raksasa_gas',
    distanceFromSun: '778,5 juta km (5,2 AU)',
    distanceValue: 43,
    diameter: '142.984 km (11x Bumi)',
    diameterValue: 24,
    rotationPeriod: '9,9 Jam (Tercepat)',
    revolutionPeriod: '11,86 Tahun',
    temperature: '~-108 °C',
    gravity: '24,79 m/s²',
    satellitesCount: 95,
    satellites: ['Ganymede', 'Callisto', 'Io', 'Europa', 'dan 91 lainnya'],
    funFact: 'Jupiter memiliki badai raksasa kuno yang disebut "Bintik Merah Raksasa" (Great Red Spot) yang ukurannya lebih besar dari planet Bumi dan telah mengamuk selama ratusan tahun.',
    description: 'Planet terbesar di Tata Surya. Merupakan raksasa gas yang tersusun terutama dari hidrogen dan helium. Karena ukurannya yang sangat besar dan rotasinya yang fantastis cepat, atmosfernya bergejolak hebat membentuk pola garis-garis berwarna-warni yang khas.',
    color: '#D8CA9D',
    accentColor: '#A5753F',
    atmosphereColor: 'rgba(216, 202, 157, 0.25)',
    surfaceTexture: 'stripes'
  },
  {
    id: 'saturn',
    name: 'Saturnus',
    englishName: 'Saturn',
    type: 'raksasa_gas',
    distanceFromSun: '1,43 miliar km (9,58 AU)',
    distanceValue: 56,
    diameter: '120.536 km',
    diameterValue: 20,
    rotationPeriod: '10,7 Jam',
    revolutionPeriod: '29,45 Tahun',
    temperature: '~-139 °C',
    gravity: '10,44 m/s²',
    satellitesCount: 146,
    satellites: ['Titan', 'Rhea', 'Enceladus', 'Mimas', 'dan 142 lainnya'],
    funFact: 'Kerapatan jenis Saturnus sangat rendah, bahkan lebih rendah dari air! Jika ada wadah air raksasa sebesar planet ini, Saturnus akan mengapung di atas air tersebut.',
    description: 'Planet yang paling anggun dan mencolok karena sistem cincinnya yang menakjubkan. Jajaran cincin tersebut terbuat dari bongkahan es, debu, dan batuan luar angkasa. Saturnus juga merupakan planet gas raksasa dengan satelit terbanyak yang berhasil diidentifikasi astronom.',
    color: '#E2BF7D',
    accentColor: '#BFA054',
    atmosphereColor: 'rgba(226, 191, 125, 0.2)',
    hasRings: true,
    ringColor: 'rgba(226, 191, 125, 0.6)',
    surfaceTexture: 'stripes'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    englishName: 'Uranus',
    type: 'raksasa_es',
    distanceFromSun: '2,87 miliar km (19,2 AU)',
    distanceValue: 68,
    diameter: '51.118 km',
    diameterValue: 16,
    rotationPeriod: '17,2 Jam',
    revolutionPeriod: '84 Tahun',
    temperature: '~-197 °C hingga -224 °C (Terdingin)',
    gravity: '8,69 m/s²',
    satellitesCount: 28,
    satellites: ['Titania', 'Oberon', 'Umbriel', 'Ariel', 'Miranda', 'dan 23 lainnya'],
    funFact: 'Sumbu rotasi Uranus hampir miring 98 derajat, artinya ia mengitari Matahari seperti bola yang menggelinding ke samping.',
    description: 'Menyandang predikat "Raksasa Es" karena kandungan unsur pembentuknya didominasi oleh es air, amonia, dan metana di atas mantel berbatu. Gas metana di atas atmosfernya menyerap cahaya merah dan memantulkan warna biru-hijau yang memukau. Kerap dicatat sebagai salah satu tempat paling dingin di Tata Surya.',
    color: '#4B70DD',
    accentColor: '#304FA4',
    atmosphereColor: 'rgba(75, 112, 221, 0.35)',
    surfaceTexture: 'smooth'
  },
  {
    id: 'neptunus',
    name: 'Neptunus',
    englishName: 'Neptune',
    type: 'raksasa_es',
    distanceFromSun: '4,5 miliar km (30,1 AU)',
    distanceValue: 80,
    diameter: '49.528 km',
    diameterValue: 15,
    rotationPeriod: '16,1 Jam',
    revolutionPeriod: '164,8 Tahun',
    temperature: '~-201 °C',
    gravity: '11,15 m/s²',
    satellitesCount: 16,
    satellites: ['Triton', 'Proteus', 'Nereid', 'dan 13 lainnya'],
    funFact: 'Sejak dideteksi penemuannya pada tahun 1846, Neptunus baru menyelesaikan satu putaran orbit penuh mengelilingi Matahari pada tahun 2011 (karena revolusinya membutuhkan waktu 165 tahun bumi!)',
    description: 'Planet terjauh yang tampak biru cerah karena senyawa metana di atmosfernya yang dinamis. Neptunus adalah planet yang paling berangin di dalam tatanan tata surya kita, di mana angin badai superekstrem dapat berhembus mencapai kecepatan 2.100 km/jam, memicu kemunculan pusaran udara gelap raksasa.',
    color: '#274E87',
    accentColor: '#1A3358',
    atmosphereColor: 'rgba(39, 78, 135, 0.4)',
    surfaceTexture: 'smooth'
  },
  {
    id: 'pluto',
    name: 'Pluto (Dwarf/Katai)',
    englishName: 'Pluto',
    type: 'planet_katai',
    distanceFromSun: '5,91 miliar km (39,5 AU)',
    distanceValue: 92,
    diameter: '2.376 km',
    diameterValue: 5,
    rotationPeriod: '6,4 Hari',
    revolutionPeriod: '248 Tahun',
    temperature: '~-229 °C',
    gravity: '0,62 m/s²',
    satellitesCount: 5,
    satellites: ['Charon', 'Nix', 'Hydra', 'Kerberos', 'Styx'],
    funFact: 'Pluto memiliki area es berbentuk hati (bernama Tombaugh Regio) yang besar di permukaannya dari nitrogen beku.',
    description: 'Sempat dihitung sebagai planet kesembilan dari tahun 1930 hingga 2006. Pada tahun 2006, IAU (Persatuan Astronomi Internasional) menetapkan syarat definisi planet baru secara ilmiah. Pluto digolongkan "Planet Katai" karena gagal memenuhi kriteria ketiga: belum mampu "membersihkan" lingkungannya (gravitasi Pluto belum cukup dominan di wilayah sabuk Kuiper dari batuan beku lainnya).',
    color: '#B09B8E',
    accentColor: '#6E6159',
    atmosphereColor: 'rgba(176, 155, 142, 0.15)',
    surfaceTexture: 'crater'
  }
];

export const OTHER_CELESTIAL_BODIES = [
  {
    name: 'Sabuk Asteroid',
    description: 'Wilayah berbentuk cincin raksasa di antara orbit planet Mars dan Jupiter yang dihuni oleh jutaan pecahan batuan logam berukuran kecil hingga raksasa. Asteroid terbentuk dari sisa-sisa material saat Tata Surya pertama kali berkumpul, namun gagal membentuk planet akibat gangguan gravitasi kuat dari planet gas raksasa Jupiter. Asteroid terbesar yang teridentifikasi adalah Ceres (sekarang digolongkan planet katai).',
    fact: 'Sabuk asteroid memiliki rentang lebar jutaan kilometer, namun total seluruh massanya jika digabung hanya mencapai 3-4% dari massa Bulan kita.'
  },
  {
    name: 'Komet ("Bintang Berambut")',
    description: 'Benda angkasa yang mirip dengan batu es kotor yang mengorbit Matahari dalam jalur elips (lonjong) yang sangat eksentrik. Terbuat dari es air, gas karbon monoksida mampat, metana beku, serta partikel debu kosmis. Ketika mendekati jalur orbit Matahari, panas radiasi menguapkan material esnya membentuk kabut gas bersinar (koma) dan ekor debu membentang jutaan kilometer. Uniknya, ekor komet selalu mengarah MENJAUHI arah Matahari karena didorong oleh angin matahari.',
    fact: 'Komet legendaris Halley meluncur mendekati Bumi setiap 75-76 tahun sekali, dan akan terlihat kembali pada pertengahan 2061.'
  },
  {
    name: 'Materi Meteoroid, Meteor, & Meteorit',
    description: 'Tiga fase dari batuan ruang angkasa yang sama:\n1. Meteoroid: Batuan kecil atau sisa asteroid yang melayang bebas di luar angkasa.\n2. Meteor: Meteoroid yang ketarik gaya gravitasi Bumi dan bergesekan keras dengan ketebalan atmosfer sehingga terbakar menyala (sering dikenal sebagai "Bintang Jatuh").\n3. Meteorit: Sisa batuan meteor yang tidak terbakar habis di atmosfer dan mendarat keras menghantam permukaan tanah Bumi.',
    fact: 'Setiap harinya diperkirakan ada sektar 100 ton material debu dan meteoroid kecil menabrak masuk melindungi permukaan atmosfer Bumi namun terbakar habis.'
  }
];

export const GENERAL_THEORY_SECTIONS = [
  {
    title: 'A. Apa itu Tata Surya?',
    content: 'Tata Surya adalah susunan benda-benda langit yang terdiri atas sebuah bintang yang disebut Matahari sebagai pusatnya, dan semua objek yang terikat oleh gaya gravitasinya: 8 planet besar (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus), planet-planet kerdil/katai (seperti Pluto, Ceres, Eris), ratusan satelit alami pendamping planet, jutaan asteroid mampat, serta triliunan komet es.'
  },
  {
    title: 'B. Pengelompokan Planet di Tata Surya',
    content: 'Ada beberapa klasifikasi pembagian planet penting yang dipelajari di kelas 7 SMP:\n\n' +
      '1. **Berdasarkan Bumi sebagai Pembatas (Orbit Bumi):**\n' +
      '   - **Planet Inferior:** Planet yang orbitnya di dalam orbit Bumi (Merkurius, Venus).\n' +
      '   - **Planet Superior:** Planet yang orbitnya berada di luar orbit Bumi (Mars, Jupiter, Saturnus, Uranus, Neptunus).\n\n' +
      '2. **Berdasarkan Sabuk Asteroid sebagai Pembatas:**\n' +
      '   - **Planet Dalam (Inner Planets):** Terletak di antara Matahari dan sabuk asteroid. Berbatu kompak, berukuran relatif kecil, sedikit satelit, tidak bercincin (Merkurius, Venus, Bumi, Mars).\n' +
      '   - **Planet Luar (Outer Planets):** Terletak di luar sabuk asteroid. Sebagian besar tersusun atas raksasa gas/es tebal, berukuran raksasa, satelit melimpah, memiliki cincin (Jupiter, Saturnus, Uranus, Neptunus).\n\n' +
      '3. **Berdasarkan Komposisi Penyusunnya:**\n' +
      '   - **Planet Terestrial (Kebumian):** Berbatu padat mirip Bumi (Merkurius, Venus, Bumi, Mars).\n' +
      '   - **Planet Jovian (Gas Raksasa):** Planet raksasa gas dengan kerapatan rendah (Jupiter, Saturnus, Uranus, Neptunus).'
  },
  {
    title: 'C. Gerak Planet: Rotasi & Revolusi',
    content: 'Setiap planet mengalami dua pergerakan periodik konstan:\n\n' +
      '- **Rotasi:** Perputaran planet pada poros/sumbunya sendiri. Gerak ini menyebabkan terjadinya peristiwa siang dan malam serta perbedaan waktu lokal di Bumi.\n' +
      '- **Revolusi:** Perjalanan planet mengitari Matahari dalam satu lingkaran orbit penuh. Gerak ini menyebabkan terjadinya pergantian musim sepanjang tahun dan perubahan penampakan rasi bintang dari Bumi.'
  },
  {
    title: 'D. Hukum Hukum Astronomi Dasar',
    content: '1. **Hukum Kepler I:** Orbit setiap planet berbentuk elips (lonjong), di mana Matahari berada di salah satu titik fokusnya.\n' +
      '2. **Hukum Kepler II:** Garis khayal yang menghubungkan planet ke Matahari menyapu luas juring ruang yang sama dalam jangka waktu yang sama. Kecepatan orbit planet akan bertambah cepat saat mendekati Matahari (perihelion) dan akan melambat saat menjauhi Matahari (aphelion).\n' +
      '3. **Hukum Kepler III:** Pangkat dua periode revolusi planet sebanding dengan pangkat tiga jarak rata-rata planet tersebut ke Matahari ($T^2 \\propto r^3$).'
  }
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'multiple_choice',
    questionText: 'Manakah lapisan terluar dari gas Matahari yang berwarna keperakan dan hanya terlihat jelas saat gerhana matahari total terjadi?',
    options: ['Fotosfer', 'Kromosfer', 'Korona', 'Inti Matahari'],
    correctAnswer: '2', // Index 2 is 'Korona'
    explanation: 'Korona adalah lapisan gas atmosfer luar Matahari yang tebalnya jutaan kilometer namun berdensitas rendah. Lapisan ini memancarkan cahaya keperakan redup dan paling baik diamati ketika piringan silau Fotosfer terhalang penuh oleh Bulan.',
    difficulty: 'sedang'
  },
  {
    id: 2,
    type: 'multiple_choice',
    questionText: 'Mengapa Venus dijuluki sebagai planet terpanas di Tata Surya, mengalahkan Merkurius yang sejatinya berada lebih dekat ke Matahari?',
    options: [
      'Venus memiliki banyak gunung berapi yang aktif memanaskan atmosfer.',
      'Venus diliputi awan karbon dioksida sangat tebal yang menghasilkan efek rumah kaca ekstrem.',
      'Rotasi Venus searah jarum jam sehingga menyerap panas terus-menerus.',
      'Venus memiliki inti magnetik berkekuatan raksasa.'
    ],
    correctAnswer: '1', // Index 1 is 'Venus diliputi...'
    explanation: 'Venus tertutup atmosfer tebal yang didominasi oleh gas Karbon Dioksida (CO2) sebesar 96%. Gas rumah kaca ini memerangkap panas radiasi matahari berlebih di permukaannya sehingga suhunya mencapai ~462 °C konstan, lebih panas dibanding siang hari di Merkurius.',
    difficulty: 'mudah'
  },
  {
    id: 3,
    type: 'true_false',
    questionText: 'Ekor komet selalu membentang panjang mengarah mendekati ke arah pusat gravitasi Matahari saat mengorbit.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation: 'Ekor komet selalu mengarah menjauhi Matahari. Hal ini disebabkan karena material gas dan debu komet yang lepas ditiup kencang oleh radiasi termal dan hembusan angin partikel bermuatan (solar wind) dari Matahari.',
    difficulty: 'sedang'
  },
  {
    id: 4,
    type: 'multiple_choice',
    questionText: 'Pembagian planet menjadi "Planet Dalam" dan "Planet Luar" dipisahkan secara batas lintasan oleh keberadaan materi...',
    options: ['Satelit Bumi', 'Sabuk Asteroid', 'Sabuk Kuiper', 'Garis Orbit Pluto'],
    correctAnswer: '1', // Index 1 is 'Sabuk Asteroid'
    explanation: 'Sabuk Asteroid terletak di antara lintasan planet berbatu (Mars) dan planet raksasa gas (Jupiter). Jalur sabuk asteroid menjadi sekat pemisah geologis antara kategori Planet Dalam (Merkurius, Venus, Bumi, Mars) dan Planet Luar (Jupiter, Saturnus, Uranus, Neptunus).',
    difficulty: 'mudah'
  },
  {
    id: 5,
    type: 'multiple_choice',
    questionText: 'Mengapa Pluto secara ilmiah resmi dikeluarkan dari jajaran kategori utama Planet reguler pada konferensi IAU tahun 2006?',
    options: [
      'Ukuran Pluto mengecil drastis akibat es yang mencair.',
      'Jarak Pluto berpindah menjauh keluar melampaui galaksi Bima Sakti.',
      'Pluto tidak memiliki bentuk bulat yang sempurna.',
      'Gravitasi Pluto belum cukup besar untuk membersihkan orbitnya dari benda angkasa lain (clearing the neighborhood).'
    ],
    correctAnswer: '3', // Index 3
    explanation: 'Menurut syarat IAU 2006, planet sejati harus mengorbit Matahari, berbentuk membulat (keseimbangan hidrostatis), dan telah melenyapkan/menyapu bersih sisa material batuan lain di sekitar lintasannya. Pluto dianggap gagal memenuhi syarat ketiga karena lokasinya di Sabuk Kuiper dihuni ratusan es dan puing sabuk Kuiper.',
    difficulty: 'sedang'
  },
  {
    id: 6,
    type: 'true_false',
    questionText: 'Rotasi Bumi berputar pada porosnya menyebabkan terjadinya perubahan durasi musim gugur dan musim semi di belahan utara Bumi.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation: 'Pergantian musim di Bumi disebabkan oleh Gerak Revolusi Bumi mengelilingi Matahari dipadu dengan kemiringan sumbu rotasi Bumi (23.5 derajat). Sedangkan rotasi Bumi bertanggung jawab atas pergantian Siang dan Malam serta perbedaan waktu.',
    difficulty: 'sedang'
  },
  {
    id: 7,
    type: 'fill_gap',
    questionText: 'Batuan luar angkasa kecil yang terbakar menyala di atmosfer Bumi dan sering nampak berkilau di langit malam sering kita sebut sebagai...',
    correctAnswer: 'meteor',
    explanation: 'Saat batu meteoroid meluncur jatuh ditarik gravitasi bumi, gesekan dasyat dengan kerapatan atmosfer membakarnya menyala bersinar di langit (fase ini dinamakan Meteor atau "Bintang Jatuh"). Jika sampai jatuh menyentuh tanah disebut Meteorit.',
    difficulty: 'mudah'
  },
  {
    id: 8,
    type: 'multiple_choice',
    questionText: 'Hukum Kepler ke-berapa yang menyatakan secara eksak bahwa pangkat dua periode revolusi planet sebanding dengan pangkat tiga jarak rata-rata planet tersebut dari Matahari?',
    options: ['Hukum Kepler I', 'Hukum Kepler II', 'Hukum Kepler III', 'Hukum Gravitasi Newton III'],
    correctAnswer: '2', // Index 2
    explanation: 'Hukum Kepler III (Hukum Harmonik) menyatakan perbandingan kuadrat periode revolusi planet ($T^2$) terhadap pangkat tiga jarak rata-ratanya ke matahari ($r^3$) adalah konstan untuk semua planet mengitari matahari.',
    difficulty: 'sulit'
  },
  {
    id: 9,
    type: 'multiple_choice',
    questionText: 'Manakah planet yang memiliki poros rotasi yang sangat rebah/miring sebesar 98 derajat, sehingga tampak menggelinding ke samping saat mengitari orbitnya?',
    options: ['Jupiter', 'Uranus', 'Saturnus', 'Neptunus'],
    correctAnswer: '1', // Uranus (index 1)
    explanation: 'Uranus memiliki kemiringan sumbu rotasi yang sangat ekstrem yaitu 98 derajat. Peneliti memperkirakan tabrakan kolosal dengan embrio protoplanet seukuran Bumi di awal pembentukan Tata Surya memiringkan poros Uranus ke arah menyamping.',
    difficulty: 'sedang'
  },
  {
    id: 10,
    type: 'fill_gap',
    questionText: 'Sebutkan nama satelit alami terbesar di planet Saturnus yang terkenal memiliki atmosfer tebal serta kawah berisi danau gas metana cair...',
    correctAnswer: 'titan',
    explanation: 'Titan adalah satelit raksasa milik Saturnus (sekaligus satelit terbesar kedua di Tata Surya). Titan adalah satu-satunya satelit alami yang memiliki lapisan atmosfer tebal mengandung senyawa gas organik serta lautan etana/metana cair di permukaannya.',
    difficulty: 'sulit'
  }
];
