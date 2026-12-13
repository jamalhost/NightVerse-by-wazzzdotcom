import type { GameDefinition } from '../types';

export const GAMES_CATALOG: GameDefinition[] = [
  // ARCADE (4)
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
      id: 'Hancurkan susunan balok langit malam dengan 6 formasi level dan balok berlapis baja.',
      en: 'Shatter midnight crystal bricks across 6 stage formations with armored bricks and 3 lives.',
    },
    category: 'ARCADE',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih level awal (1–6) dan geser pemukul dengan sentuhan jari atau tombol Kiri/Kanan.',
        'Mulai Level 2, balok ungu berlapis baja membutuhkan 2 pantulan untuk hancur.',
        'Bersihkan semua balok untuk naik ke gelombang formasi berikutnya dengan 3 nyawa.',
      ],
      en: [
        'Choose starting level (1–6) and slide the paddle via touch drag or Left/Right keys.',
        'From Level 2 onward, armored violet bricks take 2 hits to shatter.',
        'Clear every brick to advance through all 6 midnight formations with 3 lives.',
      ],
    },
    controlsHint: { id: 'Seret / Kiri-Kanan', en: 'Touch Drag / Left-Right' },
    accentColor: '#6EB4FF',
    coverImage: '/src/assets/images/hero_midnight_arcade_1797177355083.jpg',
    estimatedMinutes: 4,
  },
  {
    id: 'star-dodge',
    title: { id: 'Meteor Dodge', en: 'Meteor Dodge' },
    description: {
      id: 'Kendalikan pesawat bintang melewati hujan meteor berlapis dan kumpulkan kristal energi di Phaser 3.',
      en: 'Pilot a midnight starfighter through escalating meteor waves and grab energy shards in Phaser 3.',
    },
    category: 'ARCADE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Geser pesawat secara horizontal dengan sentuhan jari, tombol Kiri/Kanan, atau A/D.',
        'Hindari meteor yang jatuh dan jalur laser berkedip pada level tinggi.',
        'Tangkap kristal biru (+25 poin) untuk meningkatkan skor sementara level kecepatan naik tiap 15 detik.',
      ],
      en: [
        'Steer your starfighter horizontally with touch drag, Left/Right buttons, or A/D keys.',
        'Dodge falling meteors and telegraphed laser lanes in higher waves.',
        'Collect blue energy shards (+25 pts) as speed levels escalate every 15 seconds.',
      ],
    },
    controlsHint: { id: 'Seret / Kiri-Kanan / AD', en: 'Drag / Left-Right / AD' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 3,
  },
  {
    id: 'orbit-dash',
    title: { id: 'Orbit Dash', en: 'Orbit Dash' },
    description: {
      id: 'Berpindah antara orbit dalam dan luar mengelilingi bulan sambil menghindari rintangan berputar di Phaser 3.',
      en: 'Flip between inner and outer lunar orbits to dodge crimson barriers and catch energy rings in Phaser 3.',
    },
    category: 'ARCADE',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih gelombang awal (W1–W5), lalu ketuk layar atau tekan Spasi untuk berpindah jalur orbit.',
        'Tangkap cincin hijau (+20 poin) dan hindari penghalang merah yang melintas.',
        'Kecepatan putar meningkat bertahap setiap 12 detik seiring naiknya gelombang.',
      ],
      en: [
        'Choose starting wave (W1–W5), then tap or press Space to switch inner/outer orbits.',
        'Grab green energy rings (+20 pts) and avoid crimson orbital hazards.',
        'Orbit speed escalates every 12 seconds as new waves unlock.',
      ],
    },
    controlsHint: { id: 'Ketuk / Spasi', en: 'Tap / Space' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 3,
  },

  // PUZZLE (6)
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
      id: 'Latih daya ingatmu dengan mencocokkan pasangan simbol malam di 4 tingkat ukuran papan.',
      en: 'Flip moonlit cards and match every celestial pair across 4 progressive board sizes.',
    },
    category: 'PUZZLE',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih level papan (Lv 1: 4x3, Lv 2: 4x4, Lv 3: 5x4, atau Lv 4: 6x4).',
        'Ketuk dua kartu untuk membuka simbolnya.',
        'Cocokkan semua pasangan dengan jumlah langkah dan waktu paling efisien.',
      ],
      en: [
        'Pick a board level (Lv 1: 4x3, Lv 2: 4x4, Lv 3: 5x4, or Lv 4: 6x4).',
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
      id: '12 papan teka-teki angka 9x9 dari Mudah hingga Menantang dengan mode catatan dan petunjuk.',
      en: '12 classic 9x9 logic puzzles from Easy to Hard with notes mode, conflict detection, and hints.',
    },
    category: 'PUZZLE',
    difficulty: 'hard',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih salah satu dari 12 papan Sudoku (Mudah #1–#4, Sedang #5–#8, Menantang #9–#12).',
        'Isi setiap baris, kolom, dan kotak 3x3 dengan angka 1–9 tanpa pengulangan.',
        'Aktifkan mode Catatan (Notes) atau gunakan Petunjuk jika membutuhkan bantuan.',
      ],
      en: [
        'Choose from 12 curated Sudoku boards (Easy #1–#4, Medium #5–#8, Hard #9–#12).',
        'Fill every row, column, and 3x3 box with digits 1–9 without repeats.',
        'Toggle Notes mode or tap Hint to reveal a valid cell.',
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
  {
    id: 'minesweeper',
    title: { id: 'Night Minesweeper', en: 'Night Minesweeper' },
    description: {
      id: 'Buka kotak aman dan tandai ranjau tersembunyi di 5 level grid dari 7x7 hingga 12x12 tanpa meledakkan satu pun.',
      en: 'Clear safe tiles and flag hidden mines across 5 grid difficulty levels (7x7 to 12x12).',
    },
    category: 'PUZZLE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih salah satu dari 5 level grid (7x7, 8x8, 9x9, 10x10, atau 12x12).',
        'Ketukan pertama selalu dijamin aman membuka area awal.',
        'Gunakan tombol Mode Bendera (atau klik kanan) untuk menandai posisi ranjau.',
      ],
      en: [
        'Select any of the 5 grid levels (7x7, 8x8, 9x9, 10x10, or 12x12).',
        'Your very first tap is guaranteed safe and opens an initial clearing.',
        'Switch to Flag Mode (or right-click) to mark suspected mines.',
      ],
    },
    controlsHint: { id: 'Ketuk / Mode Bendera', en: 'Tap / Flag Mode' },
    accentColor: '#4ADE80',
    estimatedMinutes: 4,
  },
  {
    id: 'lights-out',
    title: { id: 'Moonlight Switch', en: 'Moonlight Switch' },
    description: {
      id: 'Padamkan semua lampu ubin dalam 12 level teka-teki logika simetri dengan langkah sesedikit mungkin.',
      en: 'Extinguish every glowing tile across 12 solvable logic levels using as few moves as possible.',
    },
    category: 'PUZZLE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Mengetuk sebuah ubin akan membalik status lampu ubin itu serta 4 tetangga tegak lurusnya.',
        'Padamkan seluruh ubin pada papan untuk menuntaskan level.',
        'Selesaikan semua 12 level dan usahakan mencapai target Par langkah!',
      ],
      en: [
        'Tapping any tile toggles that tile plus its 4 orthogonal neighbors.',
        'Turn off all glowing tiles on the board to clear the level.',
        'Complete all 12 handcrafted levels and aim for the Par move count!',
      ],
    },
    controlsHint: { id: 'Ketuk Ubin', en: 'Tap Tiles' },
    accentColor: '#A78BFA',
    estimatedMinutes: 4,
  },
  {
    id: 'nonogram',
    title: { id: 'Star Nonogram', en: 'Star Nonogram' },
    description: {
      id: 'Pecahkan 8 level teka-teki gambar logika 5x5 dan 6x6 menggunakan petunjuk deret angka tiap baris dan kolom.',
      en: 'Solve 8 handcrafted 5x5 and 6x6 picture logic puzzles using row and column number clues.',
    },
    category: 'PUZZLE',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Angka di tepi menunjukkan panjang kelompok kotak terisi berurutan di baris/kolom itu.',
        'Gunakan mode Isi Kotak untuk mewarnai sel dan Tandai X untuk sel yang pasti kosong.',
        'Tuntaskan semua 8 gambar piksel kosmos!',
      ],
      en: [
        'Edge numbers indicate lengths of consecutive filled blocks in that row or column.',
        'Use Fill mode to paint cells and Mark X to rule out empty cells.',
        'Complete all 8 celestial pixel-art levels!',
      ],
    },
    controlsHint: { id: 'Ketuk Sel / Tandai X', en: 'Tap Cell / Mark X' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 5,
  },

  // CASUAL (3)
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
  {
    id: 'color-match',
    title: { id: 'Chroma Pulse', en: 'Chroma Pulse' },
    description: {
      id: 'Uji ketajaman fokus warna dan kata dalam 3 level kecepatan sebelum waktu dan nyawa habis.',
      en: 'Test your focus between ink color and word meaning across 3 speed levels before time runs out.',
    },
    category: 'CASUAL',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Perhatikan perintah di atas kartu: pilih berdasarkan WARNA TINTA atau ARTI KATA.',
        'Ketuk tombol warna yang tepat secepat mungkin untuk menjaga combo beruntun.',
        'Pilih Level 1 (Santai), Level 2 (Cepat), atau Level 3 (Kilat).',
      ],
      en: [
        'Read the prompt above the card: match either the INK COLOR or WORD MEANING.',
        'Tap the matching swatch quickly to build your streak multiplier.',
        'Choose Level 1 (Calm), Level 2 (Brisk), or Level 3 (Blitz).',
      ],
    },
    controlsHint: { id: 'Ketuk Warna / 1-4', en: 'Tap Swatch / 1-4' },
    accentColor: '#6EB4FF',
    estimatedMinutes: 2,
  },

  // QUIZ (3)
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
    status: 'available',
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
  {
    id: 'midnight-trivia',
    title: { id: 'Midnight Trivia', en: 'Midnight Trivia' },
    description: {
      id: 'Kuis pengetahuan malam 8 level tema (Astronomi, Logika, Geografi, Sains, Game, Teknologi, Sejarah, & Mitologi).',
      en: '8-level bilingual quiz across Astronomy, Logic, Geography, Science, Gaming, Tech, History, & Mythology.',
    },
    category: 'QUIZ',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih salah satu dari 8 level tema kuis (5 pertanyaan per level).',
        'Jawab cepat dan pertahankan streak benar untuk bonus skor berlipat.',
        'Setiap jawaban langsung disertai fakta singkat agar makin seru.',
      ],
      en: [
        'Pick any of the 8 themed quiz levels (5 questions per level).',
        'Keep an unbroken answer streak for bonus score multipliers.',
        'Every answer reveals a concise explanation.',
      ],
    },
    controlsHint: { id: 'Pilih Jawaban', en: 'Tap Answer' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },

  // ADVENTURE (3)
  {
    id: 'maze-escape',
    title: { id: 'Maze Escape', en: 'Maze Escape' },
    description: {
      id: 'Jelajahi 10 level labirin reruntuhan bercahaya bulan dari 7x7 hingga 21x21 dan temukan gerbang keluar.',
      en: 'Navigate 10 progressive moonlit labyrinths from 7x7 to 21x21 and find the exit portal.',
    },
    category: 'ADVENTURE',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Gerakkan penjelajah melewati lorong menggunakan D-Pad sentuh, usap, atau panah.',
        'Kumpulkan lentera ungu di jalan untuk skor tambahan sebelum menuju gerbang hijau.',
        'Pilih atau taklukkan seluruh 10 level labirin yang progresnya tersimpan otomatis.',
      ],
      en: [
        'Move through corridors using touch D-Pad, swipe, or arrow keys.',
        'Grab violet lanterns for bonus points before reaching the green exit.',
        'Advance or replay unlocked stages across all 10 labyrinth levels.',
      ],
    },
    controlsHint: { id: 'D-Pad / Usap / WASD', en: 'D-Pad / Swipe / WASD' },
    accentColor: '#6EB4FF',
    coverImage: '/src/assets/images/maze_moonlit_ruins_1797177355629.jpg',
    estimatedMinutes: 4,
  },
  {
    id: 'dungeon-hop',
    title: { id: 'Shadow Ruins', en: 'Shadow Ruins' },
    description: {
      id: 'Petualangan taktis berbasis giliran di 8 lantai reruntuhan: ambil Kunci Bulan, hindari Penjaga Bayangan, dan keluar!',
      en: 'Turn-based tactical adventure across 8 ruin floors: grab the Moon Key, outsmart Shadow Sentinels, and escape!',
    },
    category: 'ADVENTURE',
    difficulty: 'medium',
    status: 'available',
    scoreUnit: 'floors',
    instructions: {
      id: [
        'Setiap langkahmu diikuti 1 langkah oleh Penjaga Bayangan—perhatikan panah arah gerak penjaga.',
        'Ambil Kunci Bulan (emas) untuk membuka Gerbang Rune hijau, lalu melangkahlah keluar.',
        'Tersedia 8 lantai berurutan dengan tata letak dan tantangan baru di tiap lantai.',
      ],
      en: [
        'Each step you take advances Shadow Sentinels by 1 step—watch their next-move arrows.',
        'Pick up the golden Moon Key to unlock the green Rune Gate, then step inside.',
        'Clear all 8 progressively tricky dungeon floors.',
      ],
    },
    controlsHint: { id: 'D-Pad / Usap / WASD', en: 'D-Pad / Swipe / WASD' },
    accentColor: '#A78BFA',
    estimatedMinutes: 5,
  },
  {
    id: 'void-jumper',
    title: { id: 'Moon Leap', en: 'Moon Leap' },
    description: {
      id: 'Lompati pijakan melayang menembus 6 menara langit malam hingga puncak 900m tanpa terjatuh ke kehampaan.',
      en: 'Bounce upward across floating lunar ledges through 6 night-tower stages up to 900m.',
    },
    category: 'ADVENTURE',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Karakter melompat otomatis setiap menyentuh pijakan; gunakan Kiri/Kanan atau panah/A-D untuk mengarahkan.',
        'Pijakan ungu memantulkanmu jauh lebih tinggi untuk melompati jarak lebar.',
        'Capai target ketinggian di tiap tahap untuk membuka 6 menara langit malam.',
      ],
      en: [
        'Auto-bounce off platforms and steer left or right with buttons, touch, or A/D keys.',
        'Violet spring ledges launch you extra high.',
        'Hit the target altitude on each stage to unlock all 6 tower levels.',
      ],
    },
    controlsHint: { id: 'Kiri-Kanan / Sentuh', en: 'Left-Right / Touch' },
    accentColor: '#4ADE80',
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
    status: 'available',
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
      id: 'Selidiki 4 kasus misteri fiksi malam hari: periksa bukti, dengarkan saksi, dan tentukan pelakunya.',
      en: 'Investigate 4 original midnight mystery cases: inspect evidence, question suspects, and solve the crime.',
    },
    category: 'MYSTERY',
    difficulty: 'medium',
    status: 'featured',
    scoreUnit: 'cases',
    instructions: {
      id: [
        'Pilih salah satu dari 4 berkas kasus misteri yang tersedia.',
        'Kumpulkan semua barang bukti dan baca kesaksian setiap saksi.',
        'Analisis kontradiksi alibi lalu pilih pelaku dan motif yang tepat untuk membuka akhir cerita.',
      ],
      en: [
        'Choose from 4 original midnight mystery case files.',
        'Collect every piece of physical evidence and interview witnesses.',
        'Spot contradictions in their alibis and make your accusation to unlock endings.',
      ],
    },
    controlsHint: { id: 'Pilih & Analisis', en: 'Tap & Deduce' },
    accentColor: '#A78BFA',
    coverImage: '/src/assets/images/mini_detective_noir_1797177356977.jpg',
    estimatedMinutes: 6,
  },
  {
    id: 'cipher-break',
    title: { id: 'Midnight Cipher', en: 'Midnight Cipher' },
    description: {
      id: 'Pecahkan 6 transmisi sandi rahasia malam hari dengan memutar dial pergeseran huruf dan membaca petunjuk.',
      en: 'Decode 6 nocturnal Caesar-shift transmissions using an interactive shift dial and case hints.',
    },
    category: 'MYSTERY',
    difficulty: 'medium',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Putar dial Pergeseran Mundur (−) atau (+) untuk menggeser kembali huruf-huruf sandi.',
        'Amati Pratinjau Dekode hingga membentuk kata kunci yang sesuai dengan konteks kasus.',
        'Selesaikan semua 6 kasus rahasia menara malam!',
      ],
      en: [
        'Adjust the backward shift dial (− / +) to shift encrypted letters back into place.',
        'Watch the Decoded Preview until a meaningful keyword emerges.',
        'Crack all 6 midnight transmissions!',
      ],
    },
    controlsHint: { id: 'Dial Geser − / +', en: 'Shift Dial − / +' },
    accentColor: '#A78BFA',
    estimatedMinutes: 4,
  },

  // SIMULATION (3)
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
    estimatedMinutes: 5,
    coverImage: '/src/assets/images/night_fishing_lake_1797177355940.jpg',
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
    status: 'available',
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
  {
    id: 'potion-lab',
    title: { id: 'Astral Apothecary', en: 'Astral Apothecary' },
    description: {
      id: 'Racik 6 level ramuan malam dari Daun Bulan hingga Embun Malam sambil menjaga suhu kuali tetap ideal.',
      en: 'Brew 6 escalating nocturnal potion orders by balancing arcane herbs and cauldron heat.',
    },
    category: 'SIMULATION',
    difficulty: 'easy',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Tambahkan bahan sesuai takaran pada kartu pesanan ramuan.',
        'Gunakan tombol Panaskan dan Dinginkan agar suhu kuali berada di zona hijau target.',
        'Ketuk Sajikan Ramuan untuk menuntaskan Level 1 hingga Level 6!',
      ],
      en: [
        'Add ingredients matching the exact recipe counts on the order card.',
        'Use Heat and Cool controls to keep cauldron temperature inside the green target band.',
        'Tap Serve Potion to complete all 6 apothecary levels!',
      ],
    },
    controlsHint: { id: 'Racik Bahan & Suhu', en: 'Mix & Temp Control' },
    accentColor: '#4ADE80',
    estimatedMinutes: 4,
  },

  // RELAXING (3)
  {
    id: 'starlight-connect',
    title: { id: 'Starlight Connect', en: 'Starlight Connect' },
    description: {
      id: 'Hubungkan bintang-bintang malam di 8 rasi bercahaya tenang sambil mendengarkan nada lonceng lembut.',
      en: 'Trace 8 serene midnight constellations star by star with gentle chime harmonies.',
    },
    category: 'RELAXING',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'stars',
    instructions: {
      id: [
        'Ketuk bintang secara berurutan dari angka 1 untuk merangkai pola rasi.',
        'Tidak ada batas waktu atau hukuman—nikmati alunan nada lembut setiap koneksi.',
        'Selesaikan pola untuk membuka hingga 8 rasi bintang malam.',
      ],
      en: [
        'Tap stars in numbered order to weave the constellation.',
        'No timers or penalties—enjoy soft chimes with each celestial link.',
        'Complete patterns to unlock all 8 night sky constellations.',
      ],
    },
    controlsHint: { id: 'Ketuk Bintang', en: 'Tap Stars' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },
  {
    id: 'zen-mandala',
    title: { id: 'Zen Harmonies', en: 'Zen Harmonies' },
    description: {
      id: 'Ikuti alunan 8 level melodi pad pentatonik malam yang menenangkan atau mainkan bebas tanpa batas waktu.',
      en: 'Echo 8 gentle pentatonic pad melody levels or unwind in Free Harmony mode with zero timers.',
    },
    category: 'RELAXING',
    difficulty: 'easy',
    status: 'available',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Dengarkan dan perhatikan urutan cahaya pada 6 kelopak nada malam.',
        'Ulangi urutan ketukan tersebut untuk menuntaskan Level 1 sampai Level 8.',
        'Gunakan mode Bebas kapan saja untuk memainkan nada pentatonik sesuai suasanamu.',
      ],
      en: [
        'Watch and listen to the glowing sequence across 6 midnight chime petals.',
        'Echo the sequence back gently to progress through Levels 1 to 8.',
        'Switch to Free Harmony mode anytime to improvise calming notes.',
      ],
    },
    controlsHint: { id: 'Ketuk Kelopak Nada', en: 'Tap Chime Petals' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },
  {
    id: 'breath-lantern',
    title: { id: 'Moonlight Breath', en: 'Moonlight Breath' },
    description: {
      id: 'Panduan pernapasan malam 4 ritme tenang (Box 4-4-4-4, 4-7-8, Koheren 5-5, Ombak Malam) bersama lentera bulan.',
      en: 'Guided nocturnal breathing companion with 4 calming cadence presets and gentle halo chimes.',
    },
    category: 'RELAXING',
    difficulty: 'easy',
    status: 'new',
    scoreUnit: 'pts',
    instructions: {
      id: [
        'Pilih salah satu dari 4 ritme pernapasan sesuai kebutuhan relaksasimu malam ini.',
        'Ikuti lingkaran cahaya yang mengembang saat menarik napas dan menguncup saat menghembuskan.',
        'Selesaikan sesi kapan pun kamu merasa lebih tenang.',
      ],
      en: [
        'Pick any of the 4 breathing cadences tailored for evening relaxation.',
        'Follow the glowing halo expanding on inhale and softly contracting on exhale.',
        'Complete your session whenever you feel centered and calm.',
      ],
    },
    controlsHint: { id: 'Ikuti Ritme Lentera', en: 'Follow Halo Cadence' },
    accentColor: '#A78BFA',
    estimatedMinutes: 3,
  },
];

export const GAMES_MAP: Record<string, GameDefinition> = Object.fromEntries(
  GAMES_CATALOG.map((g) => [g.id, g])
);
