import type { Language } from '../../types';

export interface TriviaQuestion {
  id: string;
  prompt: Record<Language, string>;
  options: Record<Language, [string, string, string, string]>;
  correctIndex: 0 | 1 | 2 | 3;
  fact: Record<Language, string>;
}

export interface TriviaLevel {
  level: number;
  title: Record<Language, string>;
  questions: TriviaQuestion[];
}

export const TRIVIA_LEVELS: TriviaLevel[] = [
  {
    level: 1,
    title: { id: 'Lv 1 · Langit & Astronomi', en: 'Lv 1 · Sky & Astronomy' },
    questions: [
      {
        id: 'ast-1',
        prompt: {
          id: 'Planet manakah yang dikenal memiliki cincin paling mencolok di tata surya?',
          en: 'Which planet is famous for the most prominent ring system in our solar system?',
        },
        options: {
          id: ['Uranus', 'Saturnus', 'Neptunus', 'Jupiter'],
          en: ['Uranus', 'Saturn', 'Neptune', 'Jupiter'],
        },
        correctIndex: 1,
        fact: {
          id: 'Cincin Saturnus tersusun dari miliaran partikel es dan batu sepanjang ratusan ribu kilometer.',
          en: 'Saturn’s rings are made of billions of ice and rock particles spanning hundreds of thousands of kilometers.',
        },
      },
      {
        id: 'ast-2',
        prompt: {
          id: 'Bintang paling terang yang tampak di langit malam Bumi adalah...',
          en: 'The brightest star visible in Earth’s night sky is...',
        },
        options: {
          id: ['Sirius', 'Polaris', 'Vega', 'Betelgeuse'],
          en: ['Sirius', 'Polaris', 'Vega', 'Betelgeuse'],
        },
        correctIndex: 0,
        fact: {
          id: 'Sirius (Alpha Canis Majoris) berjarak sekitar 8,6 tahun cahaya dari Bumi.',
          en: 'Sirius (Alpha Canis Majoris) lies roughly 8.6 light-years from Earth.',
        },
      },
      {
        id: 'ast-3',
        prompt: {
          id: 'Berapa lama kira-kira cahaya Matahari menempuh jarak hingga sampai ke Bumi?',
          en: 'Approximately how long does sunlight take to reach Earth?',
        },
        options: {
          id: ['8 detik', '8 menit', '8 jam', '8 hari'],
          en: ['8 seconds', '8 minutes', '8 hours', '8 days'],
        },
        correctIndex: 1,
        fact: {
          id: 'Cahaya menempuh 150 juta km dalam sekitar 8 menit 20 detik.',
          en: 'Light travels 150 million km in roughly 8 minutes and 20 seconds.',
        },
      },
      {
        id: 'ast-4',
        prompt: {
          id: 'Fase ketika Bulan berada tepat di antara Matahari dan Bumi disebut...',
          en: 'When the Moon passes directly between the Sun and Earth, it causes a...',
        },
        options: {
          id: ['Gerhana Bulan', 'Gerhana Matahari', 'Bulan Purnama', 'Ekuinoks'],
          en: ['Lunar Eclipse', 'Solar Eclipse', 'Full Moon', 'Equinox'],
        },
        correctIndex: 1,
        fact: {
          id: 'Gerhana Matahari terjadi pada fase Bulan Baru ketika bayangan Bulan jatuh ke Bumi.',
          en: 'A solar eclipse happens during a New Moon when the Moon casts its shadow onto Earth.',
        },
      },
      {
        id: 'ast-5',
        prompt: {
          id: 'Planet manakah di tata surya yang berotasi paling cepat?',
          en: 'Which planet in our solar system spins the fastest on its axis?',
        },
        options: {
          id: ['Merkurius', 'Bumi', 'Jupiter', 'Mars'],
          en: ['Mercury', 'Earth', 'Jupiter', 'Mars'],
        },
        correctIndex: 2,
        fact: {
          id: 'Satu hari di Jupiter hanya berlangsung sekitar 9 jam 55 menit!',
          en: 'One full day on Jupiter lasts just under 10 hours!',
        },
      },
    ],
  },
  {
    level: 2,
    title: { id: 'Lv 2 · Logika & Hitung Cepat', en: 'Lv 2 · Logic & Quick Math' },
    questions: [
      {
        id: 'log-1',
        prompt: {
          id: 'Berapa angka berikutnya pada deret ini: 2, 6, 12, 20, 30, ...?',
          en: 'What is the next number in this sequence: 2, 6, 12, 20, 30, ...?',
        },
        options: {
          id: ['38', '40', '42', '44'],
          en: ['38', '40', '42', '44'],
        },
        correctIndex: 2,
        fact: {
          id: 'Selisihnya bertambah genap berurutan: +4, +6, +8, +10, +12 sehingga 30 + 12 = 42.',
          en: 'Differences increase by +2 each step (+4, +6, +8, +10, +12), so 30 + 12 = 42.',
        },
      },
      {
        id: 'log-2',
        prompt: {
          id: 'Jika 3 lampu membutuhkan 3 menit untuk menghabiskan 3 unit daya masing-masing, berapa menit 10 lampu identik menghabiskan 1 unit dayanya masing-masing secara bersamaan?',
          en: 'If 3 lamps burn 1 unit of power each in 3 minutes, how long do 10 identical lamps take to burn 1 unit each simultaneously?',
        },
        options: {
          id: ['1 menit', '3 menit', '10 menit', '30 menit'],
          en: ['1 minute', '3 minutes', '10 minutes', '30 minutes'],
        },
        correctIndex: 1,
        fact: {
          id: 'Semua lampu menyala bersamaan, sehingga waktunya tetap 3 menit.',
          en: 'All lamps run in parallel, so the duration remains 3 minutes.',
        },
      },
      {
        id: 'log-3',
        prompt: {
          id: 'Hasil dari 15 × 12 − 30 adalah...',
          en: 'What is 15 × 12 − 30?',
        },
        options: {
          id: ['120', '150', '165', '180'],
          en: ['120', '150', '165', '180'],
        },
        correctIndex: 1,
        fact: {
          id: '15 × 12 = 180, lalu 180 − 30 = 150.',
          en: '15 × 12 = 180, and 180 − 30 = 150.',
        },
      },
      {
        id: 'log-4',
        prompt: {
          id: 'Berapa jumlah bilangan prima antara 10 dan 20?',
          en: 'How many prime numbers exist between 10 and 20?',
        },
        options: {
          id: ['2', '3', '4', '5'],
          en: ['2', '3', '4', '5'],
        },
        correctIndex: 2,
        fact: {
          id: 'Ada 4 bilangan prima di antara 10 dan 20: 11, 13, 17, dan 19.',
          en: 'There are 4 primes between 10 and 20: 11, 13, 17, and 19.',
        },
      },
      {
        id: 'log-5',
        prompt: {
          id: 'Sudut dalam sebuah segitiga sama sisi masing-masing sebesar...',
          en: 'Each interior angle of an equilateral triangle measures...',
        },
        options: {
          id: ['45°', '60°', '75°', '90°'],
          en: ['45°', '60°', '75°', '90°'],
        },
        correctIndex: 1,
        fact: {
          id: 'Total sudut segitiga adalah 180°, dibagi tiga sama besar menjadi 60°.',
          en: 'Triangle angles sum to 180°, divided equally into three 60° angles.',
        },
      },
    ],
  },
  {
    level: 3,
    title: { id: 'Lv 3 · Dunia & Geografi', en: 'Lv 3 · World & Geography' },
    questions: [
      {
        id: 'geo-1',
        prompt: {
          id: 'Selat manakah yang memisahkan Pulau Jawa dan Pulau Sumatra?',
          en: 'Which strait separates the islands of Java and Sumatra?',
        },
        options: {
          id: ['Selat Malaka', 'Selat Sunda', 'Selat Bali', 'Selat Makassar'],
          en: ['Strait of Malacca', 'Sunda Strait', 'Bali Strait', 'Makassar Strait'],
        },
        correctIndex: 1,
        fact: {
          id: 'Selat Sunda menghubungkan Laut Jawa dengan Samudra Hindia serta menjadi lokasi Gunung Krakatau.',
          en: 'Sunda Strait connects the Java Sea to the Indian Ocean and is home to Krakatoa.',
        },
      },
      {
        id: 'geo-2',
        prompt: {
          id: 'Samudra terluas dan terdalam di Bumi adalah...',
          en: 'The largest and deepest ocean on Earth is the...',
        },
        options: {
          id: ['Samudra Atlantik', 'Samudra Hindia', 'Samudra Pasifik', 'Samudra Arktik'],
          en: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
        },
        correctIndex: 2,
        fact: {
          id: 'Samudra Pasifik menutupi hampir sepertiga permukaan Bumi dan memuat Palung Mariana.',
          en: 'The Pacific covers nearly a third of Earth’s surface and holds the Mariana Trench.',
        },
      },
      {
        id: 'geo-3',
        prompt: {
          id: 'Kota manakah yang menjadi ibu kota negara Islandia?',
          en: 'Which city is the capital of Iceland?',
        },
        options: {
          id: ['Oslo', 'Helsinki', 'Reykjavík', 'Bergen'],
          en: ['Oslo', 'Helsinki', 'Reykjavík', 'Bergen'],
        },
        correctIndex: 2,
        fact: {
          id: 'Reykjavík merupakan ibu kota negara berdaulat paling utara di dunia.',
          en: 'Reykjavík is the world’s northernmost capital of a sovereign state.',
        },
      },
      {
        id: 'geo-4',
        prompt: {
          id: 'Sungai terpanjang yang mengalir melintasi Afrika Timur Laut menuju Laut Mediterania adalah...',
          en: 'The longest river flowing through northeastern Africa into the Mediterranean Sea is the...',
        },
        options: {
          id: ['Sungai Kongo', 'Sungai Nil', 'Sungai Zambezi', 'Sungai Niger'],
          en: ['Congo River', 'Nile River', 'Zambezi River', 'Niger River'],
        },
        correctIndex: 1,
        fact: {
          id: 'Panjang Sungai Nil mencapai sekitar 6.650 kilometer.',
          en: 'The Nile stretches roughly 6,650 kilometers northward.',
        },
      },
      {
        id: 'geo-5',
        prompt: {
          id: 'Benua manakah yang tidak memiliki gurun pasir panas?',
          en: 'Which continent has no hot desert regions?',
        },
        options: {
          id: ['Australia', 'Eropa', 'Amerika Selatan', 'Asia'],
          en: ['Australia', 'Europe', 'South America', 'Asia'],
        },
        correctIndex: 1,
        fact: {
          id: 'Eropa adalah satu-satunya benua berpenghuni tanpa wilayah gurun luas.',
          en: 'Europe is the only inhabited continent without expansive deserts.',
        },
      },
    ],
  },
  {
    level: 4,
    title: { id: 'Lv 4 · Sains & Alam Malam', en: 'Lv 4 · Science & Night Nature' },
    questions: [
      {
        id: 'sci-1',
        prompt: {
          id: 'Gas apa yang paling banyak menyusun atmosfer Bumi (~78%)?',
          en: 'Which gas makes up the largest share (~78%) of Earth’s atmosphere?',
        },
        options: {
          id: ['Oksigen', 'Karbon Dioksida', 'Nitrogen', 'Argon'],
          en: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
        },
        correctIndex: 2,
        fact: {
          id: 'Atmosfer Bumi tersusun sekitar 78% nitrogen dan 21% oksigen.',
          en: 'Earth’s air is about 78% nitrogen and 21% oxygen.',
        },
      },
      {
        id: 'sci-2',
        prompt: {
          id: 'Fenomena bioluminesensi membuat kunang-kunang dan plankton laut bisa...',
          en: 'Bioluminescence enables fireflies and marine plankton to...',
        },
        options: {
          id: ['Menghasilkan cahaya sendiri', 'Bernapas di ruang hampa', 'Terbang supersonik', 'Menyerap logam'],
          en: ['Emit their own light', 'Breathe in vacuum', 'Fly supersonically', 'Absorb metals'],
        },
        correctIndex: 0,
        fact: {
          id: 'Reaksi kimia antara luciferin dan oksigen menghasilkan cahaya dingin yang sangat efisien.',
          en: 'A chemical reaction between luciferin and oxygen produces cold, high-efficiency light.',
        },
      },
      {
        id: 'sci-3',
        prompt: {
          id: 'Hewan nokturnal berarti hewan yang paling aktif pada waktu...',
          en: 'A nocturnal animal is primarily active during...',
        },
        options: {
          id: ['Siang hari', 'Malam hari', 'Pagi hari saja', 'Musim dingin'],
          en: ['Daytime', 'Nighttime', 'Morning only', 'Winter'],
        },
        correctIndex: 1,
        fact: {
          id: 'Burung hantu dan kelelawar beradaptasi dengan penglihatan malam serta pendengaran tajam.',
          en: 'Owls and bats adapt with keen night vision and acute hearing.',
        },
      },
      {
        id: 'sci-4',
        prompt: {
          id: 'Simbol kimia untuk unsur Emas adalah...',
          en: 'The chemical symbol for Gold is...',
        },
        options: {
          id: ['Ag', 'Fe', 'Au', 'Cu'],
          en: ['Ag', 'Fe', 'Au', 'Cu'],
        },
        correctIndex: 2,
        fact: {
          id: 'Au berasal dari kata bahasa Latin "aurum" yang berarti fajar bersinar.',
          en: 'Au comes from the Latin word "aurum", meaning shining dawn.',
        },
      },
      {
        id: 'sci-5',
        prompt: {
          id: 'Pada suhu berapakah air murni membeku pada tekanan normal 1 atm?',
          en: 'At what temperature does pure water freeze at standard 1 atm pressure?',
        },
        options: {
          id: ['0 °C', '4 °C', '-10 °C', '32 °C'],
          en: ['0 °C', '4 °C', '-10 °C', '32 °C'],
        },
        correctIndex: 0,
        fact: {
          id: 'Titik beku air murni adalah 0 °C atau setara 32 °F.',
          en: 'Pure water freezes at 0 °C (32 °F).',
        },
      },
    ],
  },
  {
    level: 5,
    title: { id: 'Lv 5 · Dunia Game & Teka-Teki', en: 'Lv 5 · Gaming & Puzzles' },
    questions: [
      {
        id: 'gam-1',
        prompt: {
          id: 'Berapa jumlah kotak pada papan catur standar?',
          en: 'How many squares are on a standard chessboard?',
        },
        options: {
          id: ['48', '64', '81', '100'],
          en: ['48', '64', '81', '100'],
        },
        correctIndex: 1,
        fact: {
          id: 'Papan catur berukuran 8 × 8 kotak terang dan gelap berselang-seling.',
          en: 'A standard chessboard is an 8 × 8 alternating grid of 64 squares.',
        },
      },
      {
        id: 'gam-2',
        prompt: {
          id: 'Bidak manakah di permainan catur yang bergerak membentuk huruf L?',
          en: 'Which chess piece moves in an L-shape?',
        },
        options: {
          id: ['Benteng (Rook)', 'Gajah (Bishop)', 'Kuda (Knight)', 'Menteri (Queen)'],
          en: ['Rook', 'Bishop', 'Knight', 'Queen'],
        },
        correctIndex: 2,
        fact: {
          id: 'Kuda adalah satu-satunya bidak catur yang dapat melompati bidak lain.',
          en: 'The Knight is the only chess piece able to leap over other pieces.',
        },
      },
      {
        id: 'gam-3',
        prompt: {
          id: 'Dalam Sudoku 9×9, berapa jumlah total angka 1–9 yang harus muncul tepat satu kali di tiap kotak 3×3?',
          en: 'In standard 9×9 Sudoku, every 3×3 subgrid must contain each digit 1–9 how many times?',
        },
        options: {
          id: ['Satu kali', 'Dua kali', 'Tiga kali', 'Bebas'],
          en: ['Once', 'Twice', 'Three times', 'Any'],
        },
        correctIndex: 0,
        fact: {
          id: 'Setiap baris, kolom, dan kotak 3×3 berisi angka 1 hingga 9 tepat satu kali.',
          en: 'Every row, column, and 3×3 box holds digits 1 through 9 exactly once.',
        },
      },
      {
        id: 'gam-4',
        prompt: {
          id: 'Berapa nilai ubin target klasik yang menjadi nama permainan gabungan angka di kategori Teka-Teki?',
          en: 'What is the namesake target tile value of the classic number-merging grid puzzle?',
        },
        options: {
          id: ['512', '1024', '2048', '4096'],
          en: ['512', '1024', '2048', '4096'],
        },
        correctIndex: 2,
        fact: {
          id: 'Nilai ubin mengikuti perpangkatan dua: 2, 4, 8, ..., hingga 2048!',
          en: 'Tile values double along powers of two all the way up to 2048!',
        },
      },
      {
        id: 'gam-5',
        prompt: {
          id: 'Kombinasi tombol arah apa yang membedakan game Pong klasik dari Breakout?',
          en: 'What is the primary paddle axis difference between classic Pong and Breakout?',
        },
        options: {
          id: ['Pong bergerak vertikal, Breakout horizontal', 'Keduanya diagonal', 'Pong pakai dadu', 'Tidak ada perbedaan'],
          en: ['Pong moves vertically, Breakout horizontally', 'Both move diagonally', 'Pong uses dice', 'No difference'],
        },
        correctIndex: 0,
        fact: {
          id: 'Pong menggerakkan pemukul naik-turun di tepi kiri/kanan, sedangkan Breakout bergerak kiri-kanan di bawah.',
          en: 'Pong paddles slide vertically on the sides, whereas Breakout slides horizontally along the bottom.',
        },
      },
    ],
  },
  {
    level: 6,
    title: { id: 'Lv 6 · Teknologi & Kode', en: 'Lv 6 · Tech & Code' },
    questions: [
      {
        id: 'tek-1',
        prompt: {
          id: 'Dalam sistem bilangan biner komputer, satu byte terdiri dari berapa bit?',
          en: 'In binary computing, how many bits make up one byte?',
        },
        options: {
          id: ['4 bit', '8 bit', '16 bit', '32 bit'],
          en: ['4 bits', '8 bits', '16 bits', '32 bits'],
        },
        correctIndex: 1,
        fact: {
          id: 'Satu byte standar terdiri dari 8 bit dan dapat merepresentasikan 256 nilai berbeda.',
          en: 'One standard byte equals 8 bits, representing 256 possible values.',
        },
      },
      {
        id: 'tek-2',
        prompt: {
          id: 'Singkatan HTML merupakan kependekan dari...',
          en: 'HTML stands for...',
        },
        options: {
          id: ['HyperText Markup Language', 'High Transfer Machine Logic', 'Hyper Terminal Media Link', 'Host Text Mode Layer'],
          en: ['HyperText Markup Language', 'High Transfer Machine Logic', 'Hyper Terminal Media Link', 'Host Text Mode Layer'],
        },
        correctIndex: 0,
        fact: {
          id: 'HTML adalah bahasa standar untuk menyusun struktur halaman web di seluruh dunia.',
          en: 'HTML is the foundational markup language for structuring web pages worldwide.',
        },
      },
      {
        id: 'tek-3',
        prompt: {
          id: 'Kode warna heksadesimal #FFFFFF merepresentasikan warna...',
          en: 'The hexadecimal color code #FFFFFF represents...',
        },
        options: {
          id: ['Hitam pekat', 'Biru tua', 'Putih murni', 'Abu-abu'],
          en: ['Pure black', 'Deep blue', 'Pure white', 'Gray'],
        },
        correctIndex: 2,
        fact: {
          id: 'Nilai maksimal FF pada kanal Merah, Hijau, dan Biru menghasilkan cahaya putih murni.',
          en: 'Maximum FF across Red, Green, and Blue channels combines into pure white.',
        },
      },
      {
        id: 'tek-4',
        prompt: {
          id: 'Protokol apa yang mengenkripsi lalu lintas antara browser dan situs web dengan simbol gembok?',
          en: 'Which protocol encrypts browser-to-website traffic with a padlock indicator?',
        },
        options: {
          id: ['FTP', 'HTTPS', 'SMTP', 'TELNET'],
          en: ['FTP', 'HTTPS', 'SMTP', 'TELNET'],
        },
        correctIndex: 1,
        fact: {
          id: 'HTTPS menambahkan enkripsi TLS di atas HTTP agar pertukaran data tetap aman.',
          en: 'HTTPS layers TLS encryption on top of HTTP to protect data in transit.',
        },
      },
      {
        id: 'tek-5',
        prompt: {
          id: 'Struktur data manakah yang mengikuti prinsip LIFO (Last In, First Out)?',
          en: 'Which data structure follows the LIFO (Last In, First Out) principle?',
        },
        options: {
          id: ['Queue (Antrean)', 'Stack (Tumpukan)', 'Hash Table', 'Binary Tree'],
          en: ['Queue', 'Stack', 'Hash Table', 'Binary Tree'],
        },
        correctIndex: 1,
        fact: {
          id: 'Elemen terakhir yang masuk ke Stack adalah elemen pertama yang dikeluarkan.',
          en: 'The most recently pushed item onto a Stack is always popped first.',
        },
      },
    ],
  },
  {
    level: 7,
    title: { id: 'Lv 7 · Sejarah & Penemuan', en: 'Lv 7 · History & Discovery' },
    questions: [
      {
        id: 'his-1',
        prompt: {
          id: 'Siapa ilmuwan yang merumuskan hukum gravitasi universal setelah mengamati gerak planet dan benda jatuh?',
          en: 'Which scientist formulated the law of universal gravitation?',
        },
        options: {
          id: ['Galileo Galilei', 'Isaac Newton', 'Johannes Kepler', 'Nikola Tesla'],
          en: ['Galileo Galilei', 'Isaac Newton', 'Johannes Kepler', 'Nikola Tesla'],
        },
        correctIndex: 1,
        fact: {
          id: 'Isaac Newton menerbitkan karyanya dalam buku Principia Mathematica pada 1687.',
          en: 'Isaac Newton published his universal gravitation laws in Principia Mathematica in 1687.',
        },
      },
      {
        id: 'his-2',
        prompt: {
          id: 'Misi ruang angkasa Apollo 11 mendaratkan manusia pertama di Bulan pada tahun...',
          en: 'The Apollo 11 mission first landed humans on the Moon in...',
        },
        options: {
          id: ['1961', '1965', '1969', '1973'],
          en: ['1961', '1965', '1969', '1973'],
        },
        correctIndex: 2,
        fact: {
          id: 'Neil Armstrong dan Buzz Aldrin mendarat di Mare Tranquillitatis pada Juli 1969.',
          en: 'Neil Armstrong and Buzz Aldrin touched down on the Sea of Tranquility in July 1969.',
        },
      },
      {
        id: 'his-3',
        prompt: {
          id: 'Kompas magnetik pertama kali dikembangkan sebagai alat navigasi dan penentu arah di peradaban...',
          en: 'The magnetic compass was first developed for orientation and navigation in...',
        },
        options: {
          id: ['Tiongkok Kuno', 'Romawi Kuno', 'Viking Skandinavia', 'Maya'],
          en: ['Ancient China', 'Ancient Rome', 'Norse Scandinavia', 'Maya'],
        },
        correctIndex: 0,
        fact: {
          id: 'Alat penunjuk arah dari batu lodestone sudah tercatat sejak era Dinasti Han.',
          en: 'Lodestone south-pointing spoons date back to the Han Dynasty in China.',
        },
      },
      {
        id: 'his-4',
        prompt: {
          id: 'Penemuan antibiotik penisilin pada tahun 1928 dipelopori oleh...',
          en: 'The 1928 discovery of penicillin is credited to...',
        },
        options: {
          id: ['Louis Pasteur', 'Alexander Fleming', 'Marie Curie', 'Edward Jenner'],
          en: ['Louis Pasteur', 'Alexander Fleming', 'Marie Curie', 'Edward Jenner'],
        },
        correctIndex: 1,
        fact: {
          id: 'Alexander Fleming menemukan jamur Penicillium secara tidak sengaja menghambat bakteri.',
          en: 'Alexander Fleming noticed Penicillium mold halting bacterial growth in a Petri dish.',
        },
      },
      {
        id: 'his-5',
        prompt: {
          id: 'Siapakah penulis program komputer pertama di dunia pada abad ke-19 untuk Mesin Analitik?',
          en: 'Who wrote the world’s first published computer algorithm in the 19th century for the Analytical Engine?',
        },
        options: {
          id: ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Charles Babbage'],
          en: ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Charles Babbage'],
        },
        correctIndex: 0,
        fact: {
          id: 'Ada Lovelace menyusun algoritma untuk menghitung bilangan Bernoulli pada tahun 1843.',
          en: 'Ada Lovelace authored an algorithm for Bernoulli numbers in 1843.',
        },
      },
    ],
  },
  {
    level: 8,
    title: { id: 'Lv 8 · Kosmos & Mitologi', en: 'Lv 8 · Cosmos & Mythology' },
    questions: [
      {
        id: 'myt-1',
        prompt: {
          id: 'Rasi bintang manakah yang dikenal luas sebagai penunjuk arah utara di belahan Bumi utara?',
          en: 'Which bright star in Ursa Minor serves as the northern celestial pole marker?',
        },
        options: {
          id: ['Rigel', 'Polaris', 'Aldebaran', 'Altair'],
          en: ['Rigel', 'Polaris', 'Aldebaran', 'Altair'],
        },
        correctIndex: 1,
        fact: {
          id: 'Polaris terletak hampir sejajar dengan sumbu rotasi utara Bumi.',
          en: 'Polaris sits closely aligned with Earth’s northern rotational axis.',
        },
      },
      {
        id: 'myt-2',
        prompt: {
          id: 'Nama planet Mars diambil dari dewa perang dalam mitologi...',
          en: 'The planet Mars is named after the god of war in which mythology?',
        },
        options: {
          id: ['Yunani', 'Romawi', 'Nordik', 'Mesir'],
          en: ['Greek', 'Roman', 'Norse', 'Egyptian'],
        },
        correctIndex: 1,
        fact: {
          id: 'Warna kemerahan dari oksida besi di permukaannya membuat bangsa Romawi menamainya Mars.',
          en: 'Its iron-oxide crimson tint inspired the Roman name Mars.',
        },
      },
      {
        id: 'myt-3',
        prompt: {
          id: 'Dalam navigasi langit belahan Bumi selatan, empat bintang terang membentuk salib yang disebut...',
          en: 'In southern hemisphere skies, four bright stars form the famous cross constellation called...',
        },
        options: {
          id: ['Crux (Salib Selatan)', 'Lyra', 'Perseus', 'Aquarius'],
          en: ['Crux (Southern Cross)', 'Lyra', 'Perseus', 'Aquarius'],
        },
        correctIndex: 0,
        fact: {
          id: 'Rasi Crux membantu pelaut Nusantara dan Pasifik menentukan arah selatan di malam hari.',
          en: 'Crux guided Pacific and Indonesian mariners south across night oceans.',
        },
      },
      {
        id: 'myt-4',
        prompt: {
          id: 'Satelit alami terbesar milik planet Saturnus yang memiliki atmosfer tebal adalah...',
          en: 'Saturn’s largest moon, famous for its dense hazy atmosphere, is...',
        },
        options: {
          id: ['Europa', 'Io', 'Titan', 'Triton'],
          en: ['Europa', 'Io', 'Titan', 'Triton'],
        },
        correctIndex: 2,
        fact: {
          id: 'Titan bahkan memiliki danau metana cair dan lebih besar dari planet Merkurius.',
          en: 'Titan boasts liquid hydrocarbon lakes and is larger in diameter than Mercury.',
        },
      },
      {
        id: 'myt-5',
        prompt: {
          id: 'Fenomena cahaya warna-warni di langit malam kutub akibat angin surya disebut...',
          en: 'The colorful ribbons of light across polar night skies caused by solar wind are called...',
        },
        options: {
          id: ['Fatamorgana', 'Aurora', 'Supernova', 'Zodiak'],
          en: ['Mirage', 'Aurora', 'Supernova', 'Zodiac'],
        },
        correctIndex: 1,
        fact: {
          id: 'Aurora terjadi ketika partikel bermuatan Matahari bertumbukan dengan atmosfer atas Bumi.',
          en: 'Auroras ignite when charged solar particles collide with Earth’s upper atmosphere.',
        },
      },
    ],
  },
];

export function scoreTriviaAnswer(correct: boolean, nextStreak: number): number {
  if (!correct) return 0;
  return 20 + Math.min(30, (nextStreak - 1) * 5);
}
