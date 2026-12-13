import React, { useState } from 'react';
import { CheckCircle2, FileSearch, MessageSquare, Scale } from 'lucide-react';
import { audioEngine } from '../../services/audio';
import type { GameComponentProps, Language } from '../../types';

interface MysteryCase {
  id: string;
  title: { id: string; en: string };
  summary: { id: string; en: string };
  evidences: Array<{ id: string; name: { id: string; en: string }; detail: { id: string; en: string } }>;
  suspects: Array<{
    id: string;
    name: string;
    role: { id: string; en: string };
    statement: { id: string; en: string };
  }>;
  culpritId: string;
  motiveOptions: Array<{ id: string; text: { id: string; en: string } }>;
  correctMotiveId: string;
  epilogueGood: { id: string; en: string };
  epiloguePartial: { id: string; en: string };
}

const CASES: MysteryCase[] = [
  {
    id: 'observatory-watch',
    title: { id: 'Kasus 1: Jam Saku Observatorium', en: 'Case 1: The Observatory Pocket Watch' },
    summary: {
      id: 'Jam saku emas milik Kepala Astronom hilang tepat pukul 23:15 saat pemadaman singkat.',
      en: 'The Chief Astronomer’s gold pocket watch vanished at 23:15 during a brief power outage.',
    },
    evidences: [
      {
        id: 'ev1',
        name: { id: 'Jejak Lilin Biru', en: 'Blue Wax Droplets' },
        detail: {
          id: 'Tetesan lilin biru ditemukan di dekat lemari kaca tempat jam disimpan.',
          en: 'Blue candle wax droplets were found right beside the unlocked glass cabinet.',
        },
      },
      {
        id: 'ev2',
        name: { id: 'Catatan Jaga Malam', en: 'Night Logbook' },
        detail: {
          id: 'Teleskop utama sedang dikalibrasi di atap dari pukul 23:00 hingga 23:30.',
          en: 'Main roof telescope calibration ran continuously from 23:00 to 23:30.',
        },
      },
      {
        id: 'ev3',
        name: { id: 'Kuitansi Gadai', en: 'Pawn Appraisal Slip' },
        detail: {
          id: 'Nota penilaian jam antik atas inisial "B.R." tertinggal di laci arsip.',
          en: 'An antique watch appraisal note bearing initials "B.R." was left in the archive drawer.',
        },
      },
    ],
    suspects: [
      {
        id: 'aria',
        name: 'Aria',
        role: { id: 'Asisten Teleskop', en: 'Telescope Assistant' },
        statement: {
          id: '"Saya berada di kubah atap bersama dua mahasiswa sepanjang 23:00–23:30 untuk kalibrasi."',
          en: '"I was on the roof dome with two students from 23:00–23:30 calibrating the lens."',
        },
      },
      {
        id: 'bram',
        name: 'Bram',
        role: { id: 'Penjaga Arsip (B.R.)', en: 'Archive Keeper (B.R.)' },
        statement: {
          id: '"Saat mati lampu saya cuma duduk di ruang arsip dengan senter LED, tidak membawa lilin."',
          en: '"During the blackout I stayed in the archive with an LED flashlight—no candles at all."',
        },
      },
      {
        id: 'dina',
        name: 'Dina',
        role: { id: 'Kurator Tamu', en: 'Visiting Curator' },
        statement: {
          id: '"Saya baru tiba di lobi pukul 23:25 bersama petugas keamanan."',
          en: '"I only arrived at the lobby at 23:25 alongside the security guard."',
        },
      },
    ],
    culpritId: 'bram',
    motiveOptions: [
      { id: 'debt', text: { id: 'Menjual jam untuk menutup utang lewat penaksir barang antik', en: 'Selling the watch via an antique appraiser to cover debts' } },
      { id: 'prank', text: { id: 'Sekadar bercanda menyembunyikan jam', en: 'Hiding the watch as an office prank' } },
    ],
    correctMotiveId: 'debt',
    epilogueGood: {
      id: 'Kasus terpecahkan! Inisial B.R. dan tetesan lilin biru dari meja Bram membuktikan dialah pelakunya.',
      en: 'Case solved! Initials B.R. and the blue wax from Bram’s desk prove his guilt beyond doubt.',
    },
    epiloguePartial: {
      id: 'Kesimpulanmu kurang tepat—Bram sempat memindahkan barang bukti sebelum laci diperiksa ulang.',
      en: 'Your deduction missed key evidence—the true culprit slipped away before the re-inspection.',
    },
  },
  {
    id: 'midnight-archive',
    title: { id: 'Kasus 2: Manuskrip Ruang Arsip', en: 'Case 2: Midnight Archive Manuscript' },
    summary: {
      id: 'Peta bintang langka abad ke-18 hilang dari ruang baca tertutup.',
      en: 'A rare 18th-century star chart vanished from the locked reading room.',
    },
    evidences: [
      {
        id: 'ev1',
        name: { id: 'Kunci Duplikat Basah', en: 'Damp Key Impression' },
        detail: {
          id: 'Debu kapur biru menempel di lubang kunci pintu timur—persis warna kapur ruang restorasi.',
          en: 'Blue chalk dust coats the east keyhole—matching chalk from the restoration studio.',
        },
      },
      {
        id: 'ev2',
        name: { id: 'Kopi Dingin', en: 'Cold Coffee Cup' },
        detail: {
          id: 'Cangkir kopi milik Satpam masih hangat di pos utama pada pukul 00:05.',
          en: 'The guard’s coffee cup was still warm at the main desk at 00:05.',
        },
      },
    ],
    suspects: [
      {
        id: 'sari',
        name: 'Sari',
        role: { id: 'Restorator Kertas', en: 'Paper Restorer' },
        statement: {
          id: '"Saya memakai kapur biru untuk menandai bingkai rusak, tapi pintu ruang baca terkunci."',
          en: '"I use blue chalk to mark damaged frames, though the reading room was locked."',
        },
      },
      {
        id: 'eko',
        name: 'Eko',
        role: { id: 'Satpam Malam', en: 'Night Guard' },
        statement: {
          id: '"Saya tidak beranjak dari pos depan sejak tengah malam."',
          en: '"I never left the front desk since midnight."',
        },
      },
    ],
    culpritId: 'sari',
    motiveOptions: [
      { id: 'copy', text: { id: 'Membuat salinan cetak ilegal di studio restorasi', en: 'Making an unauthorized replica print in the restoration studio' } },
      { id: 'guard', text: { id: 'Kelalaian satpam meninggalkan pintu terbuka', en: 'Guard carelessness leaving the door unlocked' } },
    ],
    correctMotiveId: 'copy',
    epilogueGood: {
      id: 'Tepat! Kapur biru di lubang kunci menyingkap bahwa Sari mencetak kunci duplikat untuk menyalin peta.',
      en: 'Spot on! The blue chalk residue proved Sari molded a duplicate key to copy the chart.',
    },
    epiloguePartial: {
      id: 'Petunjuk kapur biru terlewat dalam kesimpulanmu. Pelaku asli berhasil menyembunyikan salinannya.',
      en: 'You overlooked the blue chalk clue. The real culprit concealed the replica.',
    },
  },
  {
    id: 'pier-lantern',
    title: { id: 'Kasus 3: Lentera Dermaga Padam', en: 'Case 3: The Extinguished Pier Lantern' },
    summary: {
      id: 'Kapal pasokan malam tersesat karena lentera mercusuar kecil sengaja dipadamkan.',
      en: 'A night supply boat missed the dock because the pier beacon lantern was deliberately doused.',
    },
    evidences: [
      {
        id: 'ev1',
        name: { id: 'Sarung Tangan Minyak', en: 'Kerosene-Stained Glove' },
        detail: {
          id: 'Sarung tangan kanan ukuran L berbau minyak tanah ditemukan di perahu sampan #2.',
          en: 'A size-L right glove smelling of kerosene was tucked inside skiff #2.',
        },
      },
      {
        id: 'ev2',
        name: { id: 'Jadwal Pasang', en: 'Tide Schedule' },
        detail: {
          id: 'Penyelundup ingin menunda kapal resmi agar perahu kecil bisa berlabuh duluan.',
          en: 'A smuggler wanted to delay the official boat so a skiff could unload first.',
        },
      },
    ],
    suspects: [
      {
        id: 'raka',
        name: 'Raka',
        role: { id: 'Pemilik Sampan #2', en: 'Skiff #2 Owner' },
        statement: {
          id: '"Perahu saya bertenaga dayung saja, saya tidak pernah menyentuh minyak tanah!"',
          en: '"My skiff is purely row-powered—I never touch kerosene!"',
        },
      },
      {
        id: 'lina',
        name: 'Lina',
        role: { id: 'Petugas Pelabuhan', en: 'Harbor Clerk' },
        statement: {
          id: '"Saya sibuk mencatat manifes barang di kantor pelabuhan."',
          en: '"I was busy logging cargo manifests inside the harbor office."',
        },
      },
    ],
    culpritId: 'raka',
    motiveOptions: [
      { id: 'smuggle', text: { id: 'Menunda kapal resmi demi membongkar muatan sampan lebih dulu', en: 'Delaying the official boat to unload his skiff first' } },
      { id: 'storm', text: { id: 'Angin malam meniup lentera secara alami', en: 'Night wind blew out the lantern naturally' } },
    ],
    correctMotiveId: 'smuggle',
    epilogueGood: {
      id: 'Brilian! Sarung tangan minyak tanah di sampan #2 membongkar rencana Raka.',
      en: 'Brilliant! The kerosene glove inside skiff #2 exposed Raka’s smuggling delay.',
    },
    epiloguePartial: {
      id: 'Kesimpulan belum cocok dengan bukti sarung tangan di sampan #2.',
      en: 'Your theory didn’t match the kerosene glove evidence in skiff #2.',
    },
  },
  {
    id: 'stopped-clocktower',
    title: { id: 'Kasus 4: Menara Jam yang Berhenti', en: 'Case 4: The Stopped Clocktower' },
    summary: {
      id: 'Lonceng menara kota berhenti berdentang tepat pukul 01:00 saat roda gigi utama dilepas secara diam-diam.',
      en: 'The town clocktower fell silent at 01:00 after its main brass gear was quietly removed.',
    },
    evidences: [
      {
        id: 'ev1',
        name: { id: 'Serpihan Kunyit Emas', en: 'Brass Shavings & Grease' },
        detail: {
          id: 'Pelumas jam khusus berwarna amber menempel pada kunci inggris nomor 14 di kotak alat teknisi.',
          en: 'Amber clock oil coats a #14 wrench inside the maintenance toolbox.',
        },
      },
      {
        id: 'ev2',
        name: { id: 'Memo Keluhan Suara', en: 'Noise Complaint Memo' },
        detail: {
          id: 'Seseorang menandatangani petisi menuntut dentang jam malam dimatikan karena mengganggu hotel seberang.',
          en: 'Someone filed a signed memo demanding the midnight chime be silenced for the hotel across the street.',
        },
      },
    ],
    suspects: [
      {
        id: 'nadia',
        name: 'Nadia',
        role: { id: 'Teknisi Jam Kota', en: 'Clock Technician' },
        statement: {
          id: '"Saya hanya memeriksa menara saat siang; kunci inggris #14 saya dipinjam orang malam ini."',
          en: '"I only service the tower by daylight; someone borrowed my #14 wrench tonight."',
        },
      },
      {
        id: 'hendra',
        name: 'Hendra',
        role: { id: 'Manajer Hotel Seberang', en: 'Hotel Manager' },
        statement: {
          id: '"Dentang jam itu mengganggu tamu VIP, tapi saya tidak punya akses ke kotak alat teknisi."',
          en: '"The chimes annoyed our VIP guests, yet I never touched any technician tools."',
        },
      },
    ],
    culpritId: 'hendra',
    motiveOptions: [
      { id: 'quiet-vip', text: { id: 'Membungkam dentang menara demi kenyamanan tamu hotel seberang', en: 'Silencing the midnight chimes for hotel VIP guests' } },
      { id: 'scrap', text: { id: 'Menjual roda gigi tua sebagai besi rongsok', en: 'Selling old gears for scrap value' } },
    ],
    correctMotiveId: 'quiet-vip',
    epilogueGood: {
      id: 'Tepat sekali! Memo keluhan dan akses diam-diam Hendra ke kotak alat membongkar aksinya menghentikan menara jam.',
      en: 'Exact deduction! The noise complaint memo and stolen wrench linked Hendra directly to the silent clocktower.',
    },
    epiloguePartial: {
      id: 'Motif dan bukti keluhan suara hotel masih belum selaras dengan tuduhanmu.',
      en: 'Your accusation missed the clear motive in the hotel noise memo.',
    },
  },
];

export const MiniDetectiveGame: React.FC<GameComponentProps> = ({
  language,
  savedState,
  onSaveState,
  onScoreChange,
  onGameOver,
}) => {
  const initialSolved = Array.isArray((savedState as { solved?: string[] })?.solved)
    ? ((savedState as { solved?: string[] }).solved ?? [])
    : [];

  const [caseIdx, setCaseIdx] = useState(0);
  const [collectedEv, setCollectedEv] = useState<string[]>([]);
  const [interviewed, setInterviewed] = useState<string[]>([]);
  const [selectedSuspect, setSelectedSuspect] = useState<string>('');
  const [selectedMotive, setSelectedMotive] = useState<string>('');
  const [solvedCases, setSolvedCases] = useState<string[]>(initialSolved);
  const [ending, setEnding] = useState<{ won: boolean; text: string } | null>(null);

  const activeCase = CASES[caseIdx];
  const readyToAccuse =
    collectedEv.length === activeCase.evidences.length &&
    interviewed.length === activeCase.suspects.length;

  const selectCase = (idx: number) => {
    audioEngine.play('tap');
    setCaseIdx(idx);
    setCollectedEv([]);
    setInterviewed([]);
    setSelectedSuspect('');
    setSelectedMotive('');
    setEnding(null);
  };

  const inspectEvidence = (id: string) => {
    audioEngine.play('hint');
    if (!collectedEv.includes(id)) setCollectedEv((p) => [...p, id]);
  };

  const interviewSuspect = (id: string) => {
    audioEngine.play('tap', 1.1);
    if (!interviewed.includes(id)) setInterviewed((p) => [...p, id]);
  };

  const submitVerdict = () => {
    if (!selectedSuspect || !selectedMotive) return;
    const isCorrect =
      selectedSuspect === activeCase.culpritId &&
      selectedMotive === activeCase.correctMotiveId;

    const nextSolved =
      isCorrect && !solvedCases.includes(activeCase.id)
        ? [...solvedCases, activeCase.id]
        : solvedCases;

    setSolvedCases(nextSolved);
    onSaveState?.({ solved: nextSolved });
    onScoreChange(nextSolved.length);
    setEnding({
      won: isCorrect,
      text: isCorrect ? activeCase.epilogueGood[language] : activeCase.epiloguePartial[language],
    });
    onGameOver({ score: nextSolved.length, won: isCorrect });
  };

  return (
    <div className="w-full max-w-2xl space-y-4">
      {/* Case Selector */}
      <div className="flex flex-wrap gap-2">
        {CASES.map((c, idx) => {
          const isSolved = solvedCases.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCase(idx)}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold border transition-colors ${
                caseIdx === idx
                  ? 'bg-[#A78BFA] text-[#080D18] border-[#A78BFA]'
                  : 'bg-[#172338] text-[#F5F7FB] border-white/10'
              }`}
            >
              {isSolved ? '✓ ' : ''}
              {language === 'id' ? `Kasus ${idx + 1}` : `Case ${idx + 1}`}
            </button>
          );
        })}
      </div>

      {/* Case Briefing Header */}
      <div className="relative rounded-2xl overflow-hidden bg-[#111827] border border-white/10 p-5">
        <img
          src="/src/assets/images/mini_detective_noir_1797177356977.jpg"
          alt="Detective Desk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
        <div className="relative space-y-1.5">
          <h2 className="text-lg font-bold text-[#F5F7FB]">{activeCase.title[language]}</h2>
          <p className="text-sm text-[#8996A8]">{activeCase.summary[language]}</p>
        </div>
      </div>

      {/* Evidence Collection */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-[#F5F7FB] flex items-center gap-2">
          <FileSearch className="w-4 h-4 text-[#6EB4FF]" />
          {language === 'id' ? '1. Periksa Barang Bukti' : '1. Inspect Evidence'} ({collectedEv.length}/{activeCase.evidences.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {activeCase.evidences.map((ev) => {
            const inspected = collectedEv.includes(ev.id);
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => inspectEvidence(ev.id)}
                className={`rounded-2xl p-3.5 text-left border transition-colors ${
                  inspected
                    ? 'bg-[#172338] border-[#6EB4FF]/50'
                    : 'bg-[#111827] border-white/10 hover:border-[#6EB4FF]/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F5F7FB]">{ev.name[language]}</span>
                  {inspected && <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />}
                </div>
                <p className="mt-1.5 text-xs text-[#8996A8] leading-relaxed">
                  {inspected
                    ? ev.detail[language]
                    : language === 'id'
                      ? 'Ketuk untuk menganalisis bukti.'
                      : 'Tap to inspect clue.'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Suspect Dialogues */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-[#F5F7FB] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#A78BFA]" />
          {language === 'id' ? '2. Wawancarai Saksi' : '2. Question Suspects'} ({interviewed.length}/{activeCase.suspects.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeCase.suspects.map((s) => {
            const talked = interviewed.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => interviewSuspect(s.id)}
                className={`rounded-2xl p-3.5 text-left border transition-colors ${
                  talked
                    ? 'bg-[#172338] border-[#A78BFA]/50'
                    : 'bg-[#111827] border-white/10 hover:border-[#A78BFA]/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F5F7FB]">
                    {s.name} · <span className="text-xs font-normal text-[#8996A8]">{s.role[language]}</span>
                  </span>
                  {talked && <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />}
                </div>
                <p className="mt-1.5 text-xs text-[#8996A8] italic leading-relaxed">
                  {talked
                    ? s.statement[language]
                    : language === 'id'
                      ? 'Ketuk untuk menanyakan alibi.'
                      : 'Tap to ask for alibi.'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Final Deduction */}
      <section className="rounded-2xl bg-[#111827] border border-white/10 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#F5F7FB] flex items-center gap-2">
          <Scale className="w-4 h-4 text-[#4ADE80]" />
          {language === 'id' ? '3. Kesimpulan & Tuduhan' : '3. Final Deduction'}
        </h3>

        {!readyToAccuse ? (
          <p className="text-xs text-[#8996A8]">
            {language === 'id'
              ? 'Periksa semua bukti dan wawancarai semua saksi terlebih dahulu.'
              : 'Inspect all evidence and question all suspects first.'}
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {activeCase.suspects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSuspect(s.id)}
                  className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold border ${
                    selectedSuspect === s.id
                      ? 'bg-[#6EB4FF] text-[#080D18] border-[#6EB4FF]'
                      : 'bg-[#172338] text-[#F5F7FB] border-white/10'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              {activeCase.motiveOptions.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMotive(m.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border ${
                    selectedMotive === m.id
                      ? 'bg-[#A78BFA]/20 border-[#A78BFA] text-[#F5F7FB]'
                      : 'bg-[#172338] border-white/10 text-[#8996A8]'
                  }`}
                >
                  {m.text[language]}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={!selectedSuspect || !selectedMotive}
              onClick={submitVerdict}
              className="w-full min-h-[44px] rounded-xl bg-[#4ADE80] disabled:opacity-40 text-[#080D18] text-sm font-bold"
            >
              {language === 'id' ? 'Ajukan Tuduhan' : 'Submit Verdict'}
            </button>
          </div>
        )}

        {ending && (
          <p className={`text-xs pt-1 ${ending.won ? 'text-[#4ADE80]' : 'text-rose-300'}`}>
            {ending.text}
          </p>
        )}
      </section>
    </div>
  );
};

export default MiniDetectiveGame;
