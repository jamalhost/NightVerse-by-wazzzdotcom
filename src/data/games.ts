import type { GameDefinition } from '../types';

export const GAMES_CATALOG: GameDefinition[] = [
  // ARCADE (3)
  {
    id: 'snake',
    title: { id: 'Midnight Snake', en: 'Midnight Snake' },
    description: {
      id: 'Pandu ular bercahaya mengumpulkan bintang malam tanpa menabrak dinding atau ekor sendiri.',
      en: 'Guide a starlit serpent to collect midnight orbs without colliding with walls or yourself.',
    },
    category: 'ARCADE',
    difficulty: 'easy',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Gunakan tombol arah di layar, usap kanvas, atau tombol panah/WASD untuk berbelok.',
        'Kumpulkan bintang biru (+10 poin) dan bintang ungu langka (+25 poin).',
        'Kecepatan ular meningkat bertahap setiap kali skor bertambah.',
      ],
      en: [
        'Use the on-screen D-pad, swipe gestures, or arrow/WASD keys to steer.',
        'Collect blue star orbs (+10 pts) and bonus violet comets (+25 pts).',
        'Speed increases gradually as your score climbs.',
      ],
    },
    controlsHint: { id: 'Usap / D-Pad / WASD', en: 'Swipe / D-Pad / WASD' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 3,
  },
  {
    id: 'pong',
    title: { id: 'Lunar Pong', en: 'Lunar Pong' },
    description: {
      id: 'Duel tenis meja neon lembut melawan AI malam di arena Phaser 3 berkecepatan halus.',
      en: 'Classic arcade paddle duel against an adaptive night AI powered by Phaser 3.',
    },
    category: 'ARCADE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Geser jarimu di arena atau tekan panah Atas/Bawah untuk menggerakkan pemukul kiri.',
        'Pantulkan bola energi melewati pemukul AI di sisi kanan.',
        'Pemain pertama yang mencapai 7 poin memenangkan pertandingan.',
      ],
      en: [
        'Drag vertically on the arena or use Up/Down arrows to control the left paddle.',
        'Deflect the energy ball past the AI paddle on the right.',
        'First side to reach 7 points wins the match.',
      ],
    },
    controlsHint: { id: 'Seret / Panah Atas-Bawah', en: 'Drag / Up-Down Keys' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },
  {
    id: 'breakout',
    title: { id: 'Starlight Breakout', en: 'Starlight Breakout' },
    description: {
      id: 'Hancurkan susunan balok langit malam dengan pantulan bola presisi dan 3 nyawa.',
      en: 'Shatter midnight crystal bricks with precision paddle rebounds and 3 lives.',
    },
    category: 'ARCADE',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Geser pemukul di bagian bawah dengan sentuhan jari atau tombol Kiri/Kanan.',
        'Jangan biarkan bola jatuh melewati batas bawah (kamu memiliki 3 nyawa).',
        'Bersihkan seluruh baris balok untuk naik ke gelombang berikutnya.',
      ],
      en: [
        'Slide the bottom paddle with touch drag or Left/Right arrow keys.',
        'Keep the ball in play—you start with 3 lives.',
        'Clear all bricks to advance to the next midnight wave.',
      ],
    },
    controlsHint: { id: 'Seret / Kiri-Kanan', en: 'Touch Drag / Left-Right' },
    accentColor: '#6EB4FF',
    coverImage: '/src/assets/images/hero_midnight_arcade_1797177355083.jpg',
    estimatedMinutes: 4,
  },

  // PUZZLE (4)
  {
    id: '2048',
    title: { id: '2048 Midnight', en: '2048 Midnight' },
    description: {
      id: 'Gabungkan ubin angka yang sama untuk mencapai ubin legendaris 2048.',
      en: 'Slide and merge matching number tiles across the grid to reach 2048.',
    },
    category: 'PUZZLE',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Usap ke atas, bawah, kiri, atau kanan (atau gunakan tombol panah/arah).',
        'Dua ubin bernilai sama yang bertabrakan akan bergabung menjadi nilai ganda.',
        'Rencanakan ruang agar papan tidak penuh sebelum mencapai 2048.',
      ],
      en: [
        'Swipe up, down, left, or right (or use arrow/direction buttons).',
        'Two matching tiles merge into their sum when pushed together.',
        'Keep space open until you forge the 2048 tile.',
      ],
    },
    controlsHint: { id: 'Usap / Tombol Arah', en: 'Swipe / Arrow Keys' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 5,
  },
  {
    id: 'memory-match',
    title: { id: 'Memory Match', en: 'Memory Match' },
    description: {
      id: 'Latih daya ingatmu dengan mencocokkan pasangan simbol malam sebelum langkah habis.',
      en: 'Flip moonlit cards and match every celestial pair in as few moves as possible.',
    },
    category: 'PUZZLE',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih tingkat kesulitan (Mudah 4x3, Sedang 4x4, atau Sulit 5x4).',
        'Ketuk dua kartu untuk membuka simbolnya.',
        'Cocokkan semua pasangan dengan jumlah langkah dan waktu paling efisien.',
      ],
      en: [
        'Choose board size (Easy 4x3, Medium 4x4, or Hard 5x4).',
        'Tap two cards to reveal their nocturnal symbols.',
        'Match all pairs with minimal moves and fast time for bonus score.',
      ],
    },
    controlsHint: { id: 'Ketuk Kartu', en: 'Tap Cards' },
    accentColor: '#A78BFA',
    estimatedMinutes: 2,
  },
  {
    id: 'sudoku',
    title: { id: 'Night Sudoku', en: 'Night Sudoku' },
    description: {
      id: 'Teka-teki angka 9x9 klasik dengan mode catatan, deteksi kesalahan, dan petunjuk.',
      en: 'Classic 9x9 logic grid featuring pencil notes mode, conflict detection, and hints.',
    },
    category: 'PUZZLE',
    difficulty: 'hard',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Isi setiap baris, kolom, dan kotak 3x3 dengan angka 1 sampai 9 tanpa pengulangan.',
        'Aktifkan mode Catatan (Notes) untuk menandai kandidat angka.',
        'Gunakan tombol Petunjuk jika membutuhkan bantuan satu sel.',
      ],
      en: [
        'Fill every row, column, and 3x3 box with digits 1–9 without repeats.',
        'Toggle Notes mode to jot down candidate digits.',
        'Use the Hint button to reveal one valid cell when stuck.',
      ],
    },
    controlsHint: { id: 'Ketuk Sel & Angka', en: 'Tap Cell & Keypad' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 8,
  },
  {
    id: 'sliding-puzzle',
    title: { id: 'Sliding Puzzle', en: 'Sliding Puzzle' },
    description: {
      id: 'Geser potongan ubin bernomor 1 hingga 15 ke urutan yang benar pada papan yang dijamin dapat diselesaikan.',
      en: 'Slide numbered tiles into order on a mathematically guaranteed solvable board.',
    },
    category: 'PUZZLE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'moves',
    lowerIsBetter: true,
    instructions: {
      id: [
        'Ketuk ubin yang bersebelahan dengan ruang kosong untuk menggesernya.',
        'Susun angka berurutan dari 1 hingga selesai dengan ruang kosong di pojok kanan bawah.',
        'Skor diukur dari sedikitnya jumlah langkah yang kamu perlukan.',
      ],
      en: [
        'Tap any tile adjacent to the empty slot to slide it.',
        'Arrange numbers sequentially starting from 1 with the gap at bottom-right.',
        'Lower move count earns a higher rank.',
      ],
    },
    controlsHint: { id: 'Ketuk Ubin', en: 'Tap Tile' },
    accentColor: '#4ADE80',
    estimatedMinutes: 4,
  },

  // CASUAL (2)
  {
    id: 'tic-tac-toe',
    title: { id: 'Tic Tac Toe', en: 'Tic Tac Toe' },
    description: {
      id: 'Adu strategi cepat melawan komputer dengan tiga tingkat kecerdasan berbeda.',
      en: 'Quick 3x3 strategy duel against an AI with three selectable skill levels.',
    },
    category: 'CASUAL',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'wins',
    instructions: {
      id: [
        'Pilih tingkat kesulitan AI: Santai, Seimbang, atau Tak Terkalahkan.',
        'Ketuk kotak kosong untuk menempatkan tanda X milikmu.',
        'Buat garis lurus 3 tanda secara horizontal, vertikal, atau diagonal.',
      ],
      en: [
        'Pick AI level: Casual, Balanced, or Unbeatable.',
        'Tap an empty square to place your X mark.',
        'Align three marks horizontally, vertically, or diagonally to win.',
      ],
    },
    controlsHint: { id: 'Ketuk Kotak', en: 'Tap Square' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 2,
  },
  {
    id: 'reaction-test',
    title: { id: 'Reaction Test', en: 'Reaction Test' },
    description: {
      id: 'Ukur kecepatan refleksmu dalam milidetik saat sinyal bulan berubah menjadi hijau.',
      en: 'Measure your reflex latency in milliseconds the instant the midnight signal turns green.',
    },
    category: 'CASUAL',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'ms',
    lowerIsBetter: true,
    instructions: {
      id: [
        'Ketuk layar untuk memulai fase tunggu acak.',
        'Tunggu hingga panel berubah menjadi hijau cerah, lalu ketuk secepat mungkin!',
        'Mengetuk terlalu dini akan dianggap pelanggaran dan mengulang ronde.',
      ],
      en: [
        'Tap the pad to start the randomized waiting timer.',
        'Wait until the signal turns bright green, then tap immediately!',
        'Tapping early resets the round.',
      ],
    },
    controlsHint: { id: 'Ketuk / Spasi', en: 'Tap / Spacebar' },
    accentColor: '#4ADE80',
    estimatedMinutes: 1,
  },

  // QUIZ (2)
  {
    id: 'number-guess',
    title: { id: 'Number Guess', en: 'Number Guess' },
    description: {
      id: 'Tebak angka rahasia antara 1 hingga 100 menggunakan petunjuk panas-dingin dan logika biner.',
      en: 'Deduce the hidden number between 1 and 100 using warm-cold hints and binary logic.',
    },
    category: 'QUIZ',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih rentang angka (1-50, 1-100, atau 1-500).',
        'Masukkan tebakanmu untuk mengetahui apakah angka rahasia lebih tinggi atau lebih rendah.',
        'Gunakan petunjuk khusus jika butuh perkiraan jarak atau angka genap/ganjil.',
      ],
      en: [
        'Select range difficulty (1–50, 1–100, or 1–500).',
        'Submit guesses to learn if the secret number is higher or lower.',
        'Use a hint for parity or proximity clues.',
      ],
    },
    controlsHint: { id: 'Input Angka', en: 'Number Pad' },
    accentColor: '#A78BFA',
    estimatedMinutes: 2,
  },
  {
    id: 'word-guess',
    title: { id: 'Word Guess', en: 'Word Guess' },
    description: {
      id: 'Tebak kata 5 huruf rahasia dalam Bahasa Indonesia maupun English dengan 6 kesempatan.',
      en: 'Crack the secret 5-letter word in either Indonesian or English within 6 attempts.',
    },
    category: 'QUIZ',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Ketik kata 5 huruf menggunakan papan ketik di layar atau keyboard fisik.',
        'Hijau berarti huruf & posisi benar; Kuning berarti huruf ada di posisi lain; Abu-abu tidak ada.',
        'Daftar kata otomatis mengikuti pilihan bahasa atau tombol ID/EN di dalam game.',
      ],
      en: [
        'Enter a 5-letter word using the on-screen keyboard or physical keys.',
        'Green = right letter & spot; Violet/Amber = wrong spot; Slate = not in word.',
        'Switch between Indonesian and English word decks anytime.',
      ],
    },
    controlsHint: { id: 'Keyboard Layar', en: 'On-Screen Keyboard' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 3,
  },

  // ADVENTURE (1)
  {
    id: 'maze-escape',
    title: { id: 'Maze Escape', en: 'Maze Escape' },
    description: {
      id: 'Jelajahi labirin reruntuhan bercahaya bulan yang dibuat acak dan temukan gerbang keluar.',
      en: 'Navigate procedurally generated moonlit stone labyrinths to find the exit portal.',
    },
    category: 'ADVENTURE',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Gerakkan penjelajah melewati lorong menggunakan D-Pad sentuh, usap, atau panah.',
        'Kumpulkan lentera biru di jalan untuk skor tambahan sebelum menuju gerbang hijau.',
        'Setiap level memperluas ukuran dan kompleksitas labirin secara acak.',
      ],
      en: [
        'Move through corridors using touch D-Pad, swipe, or arrow keys.',
        'Grab optional blue lanterns for bonus points before reaching the green exit.',
        'Each stage expands the procedurally generated labyrinth.',
      ],
    },
    controlsHint: { id: 'D-Pad / Usap / WASD', en: 'D-Pad / Swipe / WASD' },
    accentColor: '#6EB4FF',
    coverImage: '/src/assets/images/maze_moonlit_ruins_1797177355629.jpg',
    estimatedMinutes: 4,
  },

  // MYSTERY (2)
  {
    id: 'hidden-objects',
    title: { id: 'Attic Secrets', en: 'Attic Secrets' },
    description: {
      id: 'Temukan benda-benda tersembunyi di ruang loteng tengah malam sebelum waktu habis.',
      en: 'Spot hidden nocturnal artifacts tucked inside an illustrated midnight attic study.',
    },
    category: 'MYSTERY',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Periksa daftar benda yang dicari di bagian bawah atau samping ilustrasi.',
        'Ketuk benda yang sesuai langsung pada gambar ruang loteng.',
        'Gunakan tombol Petunjuk jika kesulitan menemukan lokasi sebuah benda.',
      ],
      en: [
        'Check the target item list beside or below the illustrated scene.',
        'Tap each matching artifact directly inside the midnight attic.',
        'Use the Hint button to pulse a spotlight near an unfound object.',
      ],
    },
    controlsHint: { id: 'Ketuk Gambar', en: 'Tap Scene' },
    accentColor: '#A78BFA',
    coverImage: '/src/assets/images/hidden_objects_attic_1797177355383.jpg',
    estimatedMinutes: 4,
  },
  {
    id: 'mini-detective',
    title: { id: 'Mini Detective', en: 'Mini Detective' },
    description: {
      id: 'Selidiki 3 kasus misteri fiksi malam hari: periksa bukti, dengarkan saksi, dan tentukan pelakunya.',
      en: 'Investigate 3 original midnight mystery cases: inspect evidence, question suspects, and solve the crime.',
    },
    category: 'MYSTERY',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'cases',
    instructions: {
      id: [
        'Pilih salah satu dari 3 berkas kasus misteri yang tersedia.',
        'Kumpulkan semua barang bukti dan baca kesaksian setiap saksi.',
        'Analisis kontradiksi alibi lalu pilih pelaku dan motif yang tepat untuk membuka akhir cerita.',
      ],
      en: [
        'Choose from 3 original midnight mystery case files.',
        'Collect every piece of physical evidence and interview witnesses.',
        'Spot contradictions in their alibis and make your accusation to unlock endings.',
      ],
    },
    controlsHint: { id: 'Pilih & Analisis', en: 'Tap & Deduce' },
    accentColor: '#A78BFA',
    coverImage: '/src/assets/images/mini_detective_noir_1797177356977.jpg',
    estimatedMinutes: 6,
  },

  // SIMULATION (2)
  {
    id: 'night-fishing',
    title: { id: 'Night Fishing', en: 'Night Fishing' },
    description: {
      id: 'Lempar kail di 3 danau malam tenang, tarik saat pelampung tenggelam, dan lengkapi ensiklopedia ikan.',
      en: 'Cast your line across 3 calm night lakes, reel in on the bite, and complete your fish logbook.',
    },
    category: 'SIMULATION',
    difficulty: 'easy',
    status: 'featured',
    scoreUnit: 'fish',
    instructions: {
      id: [
        'Pilih lokasi memancing (Dermaga Tenang, Teluk Kunang-Kunang, atau Danau Bulan).',
        'Ketuk Lempar Kail dan tunggu pelampung bergetar menandakan ikan menyambar.',
        'Ketuk Tarik Cepat tepat waktu untuk menangkap spesies langka dan menaikkan level joran!',
      ],
      en: [
        'Pick a midnight spot (Quiet Pier, Firefly Cove, or Moonlit Abyss).',
        'Tap Cast Line and watch for the bobber splash alert.',
        'Tap Reel Now before the window closes to catch rare fish and upgrade gear.',
      ],
    },
    controlsHint: { id: 'Lempar & Tarik', en: 'Cast & Reel' },
    accentColor: '#6EB4FF',
    coverImage: '/src/assets/images/night_fishing_lake_1797177355940.jpg',
    estimatedMinutes: 5,
  },
  {
    id: 'cozy-garden',
    title: { id: 'Cozy Garden', en: 'Cozy Garden' },
    description: {
      id: 'Tanam benih bunga malam, siram dengan lembut, rawat pertumbuhannya, dan panen koleksimu.',
      en: 'Plant nocturnal seeds, water pots gently, watch growth stages bloom, and harvest your greenhouse.',
    },
    category: 'SIMULATION',
    difficulty: 'easy',
    status: 'new',
    scoreUnit: 'harvest',
    instructions: {
      id: [
        'Ketuk pot tanah kosong untuk menanam benih pilihanmu.',
        'Siram tanaman yang kering agar tumbuh melewati tahap Tunas hingga Mekar.',
        'Panen bunga yang mekar penuh untuk mendapatkan Bintang dan membuka benih langka.',
      ],
      en: [
        'Tap an empty pot to plant a selected midnight seed.',
        'Water thirsty pots to advance through Sprout, Bud, and Bloom stages.',
        'Harvest full blooms to earn Stars and unlock rare nocturnal flora.',
      ],
    },
    controlsHint: { id: 'Ketuk Pot & Siram', en: 'Tap Pot & Water' },
    accentColor: '#4ADE80',
    coverImage: '/src/assets/images/cozy_garden_greenhouse_1797177356476.jpg',
    estimatedMinutes: 5,
  },

  // RELAXING (1)
  {
    id: 'starlight-connect',
    title: { id: 'Starlight Connect', en: 'Starlight Connect' },
    description: {
      id: 'Hubungkan bintang-bintang malam dengan garis cahaya tenang dan dengarkan nada lonceng lembut.',
      en: 'Trace serene midnight constellations star by star with gentle chime harmonies.',
    },
    category: 'RELAXING',
    difficulty: 'easy',
    status: 'new',
    scoreUnit: 'stars',
    instructions: {
      id: [
        'Ketuk bintang secara berurutan dari angka 1 untuk merangkai pola rasi.',
        'Tidak ada batas waktu atau hukuman—nikmati alunan nada lembut setiap koneksi.',
        'Selesaikan pola untuk membuka rasi bintang malam berikutnya.',
      ],
      en: [
        'Tap stars in numbered order to weave the constellation.',
        'No timers or penalties—enjoy soft chimes with each celestial link.',
        'Complete patterns to unlock new night sky constellations.',
      ],
    },
    controlsHint: { id: 'Ketuk Bintang', en: 'Tap Stars' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },
];

export const GAMES_MAP: Record<string, GameDefinition> = Object.fromEntries(
  GAMES_CATALOG.map((g) => [g.id, g])
);
