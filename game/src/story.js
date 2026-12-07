// story.js — every word the game speaks: Pak Tono's memory-driven dialogue,
// Bu Sari's eyewitness account, the radio broadcast, Raka's own observations
// and the ladder of hints. Content lives here, apart from the machinery, so
// the tale can grow without touching the engine.
//
// Cast:
//   Raka    — the player, Pak Tono's nephew, on closing duty tonight.
//   Pak Tono— the warung keeper. Loses things rarely; loses patience often.
//   Bu Sari — the last customer, lingering over a glass of teh tarik.
//   Kiko    — the warung cat. Collects shiny things. Answers to krupuk.

export const TITLE = 'WARUNG MALAM';
export const SUBTITLE = 'Kunci yang Hilang';
export const OBJECTIVE = 'Temukan kunci gembok sebelum Bu Sari pulang.';

// The opening exchange. Pak Tono sets the stakes and the clock: the last
// customer is still here, and a warung cannot close on an open padlock.
export const INTRO_LINES = [
  { who: 'tono', text: 'Raka! Gembok warung kuncinya hilang. Lima menit lalu masih di laci.' },
  { who: 'raka', text: 'Hilang? Warung ini tidak pernah kehilangan apa pun, Pak.' },
  { who: 'tono', text: 'Kecuali sabar saya, kalau kamu cuma berdiri. Cari! Bu Sari belum pulang — kita masih bisa tutup tepat waktu.' },
];

// Pak Tono remembers what the player has done. Each key is a game flag;
// the first matching entry wins, so his lines evolve as the hunt goes on.
export const TONO_LINES = {
  won: 'Sudah terkunci, Nak. Warung aman. Kamu memang bisa diandalkan.',
  hasKey: 'Itu dia kuncinya di tanganmu! Tunggu apa lagi? Gemboknya di pintu.',
  catFed: 'Kiko sudah pindah dari karung itu. Lihat baik-baik bekas tempat tidurnya.',
  clueFound: 'Jejak kaki dan tutup botol? Itu ulah Kiko. Kucing itu menimbun benda berkilau di tempat tidurnya.',
  radioHeard: 'Radio itu tadi membunyikan lagu kerupuk. Kiko selalu datang kalau dengar bunyi kresek-kresek.',
  sariClue: 'Bu Sari melihat Kiko membawa benda berkilau? Ke arah karung beras, katanya? Periksa karung itu.',
  start: 'Kuncinya pasti di sini, Nak. Warung ini tidak pernah kehilangan apa pun — kecuali sabar saya.',
  repeat: 'Sudah kamu periksa etalase? Radio? Karung tempat Kiko tidur? Semua sudut warung ini, Nak.',
};

// Bu Sari saw something. She tells it plainly, once, and then goes back to
// her tea — but she comments if you return with the key in hand.
export const SARI_LINES = {
  won: 'Akhirnya bisa pulang. Bilang ke Pak Tono: teh tariknya juara, kuncinya jangan hilang lagi.',
  hasKey: 'Nah, itu kuncinya. Dari tadi Kiko duduk manis di atasnya, ya?',
  first: 'Tadi saya lihat Kiko lari dari arah laci, mulutnya menggigit sesuatu yang berkilau. Dia lari ke arah karung beras di pojok itu.',
  repeat: 'Kiko, karung beras, benda berkilau. Itu saja yang saya lihat, Nak. Sisanya urusanmu.',
};

// The old radio, once switched on: static, a jingle, and the one fact about
// Kiko that the whole puzzle turns on.
export const RADIO_LINES = [
  { who: 'radio', text: 'Kresek... kresek... "♪ Kerupuk renyah, kerupuk gurih, kucing pun datang berlari... ♪"' },
  { who: 'raka', text: 'Jingle lama. Tapi benar juga — Kiko tidak pernah tahan bunyi bungkus kerupuk.' },
];

// What Raka says to himself at each hotspot, before and after the clues.
// The puzzle is solved from these observations, never by random combining.
export const LOOK_LINES = {
  etalaseDark: 'Gelap. Kaca etalase memantulkan lampu, isinya tidak kelihatan. Aku butuh cahaya.',
  etalaseLit: 'Cahaya senter menyapu etalase... Di antara bungkus mi ada jejak kaki kucing berdebu, dan satu tutup botol berkilau. Kiko pernah masuk ke sini.',
  etalaseAgain: 'Jejak kaki Kiko dan tutup botolnya. Dia menimbun benda berkilau — seperti kunci.',
  radioOff: 'Radio tua Pak Tono. Masih menyala kalau diputar tombolnya.',
  radioAgain: 'Radio masih memutar jingle kerupuk itu. Kiko menggerakkan telinganya setiap bunyi kresek terdengar.',
  sackCatAsleep: 'Kiko tidur pulas di atas karung beras. Di bawah sana tempat dia menimbun "harta"nya. Tapi dia tidak akan pindah cuma karena kuminta.',
  sackCatAwake: 'Kiko sudah bangun dan menatapku. Hidungnya bergerak-gerak. Dia mencium sesuatu... bungkus kerupuk di sakuku?',
  sackAfter: 'Di bekas tidur Kiko ada tutup botol, karet gelang, satu kancing... dan itu dia — KUNCI GEMBOK, berkilau di bawah karung!',
  sackEmpty: 'Karung beras. Harta Kiko sudah kupungut; yang tersisa cuma debu dan bulu.',
  lamp: 'Lampu gantung warung. Cahayanya hangat, tapi tidak sampai ke dalam etalase.',
  doorLocked: 'Pintu warung dan gemboknya. Tanpa kunci, gembok ini cuma pajangan besi.',
  doorAgain: 'Tinggal satu putaran kunci. Ayo.',
  shelf: 'Rak kayu: kopi sachet, gula, rokok, dan kalender tahun lalu yang tidak pernah diganti.',
  calendar: 'Kalender di dinding: lingkaran merah di tanggal hari ini. "Tutup lebih awal — ada acara keluarga." Pantas Pak Tono terburu-buru.',
  table: 'Meja Bu Sari. Gelas teh tariknya tinggal separuh — dia tidak akan menunggu selamanya.',
  drawer: 'Laci kasir. Di sinilah kunci itu terakhir terlihat. Sekarang isinya cuma struk dan karet gelang.',
};

// Raka, trying things that do not work — the game answers every attempt
// with a reason, so a wrong idea still teaches the right one.
export const FAIL_LINES = {
  krupukCatAsleep: 'Kuberikan kerupuk, tapi Kiko tidur seperti batu. Dia harus bangun dulu — telinganya cuma bergerak untuk bunyi yang dia kenal.',
  krupukElsewhere: 'Tidak ada yang tertarik pada kerupuk ini... kecuali seekor kucing tertentu.',
  senterCat: 'Kusorotkan senter ke Kiko. Dia membuka satu mata, lalu tidur lagi. Bukan cahaya yang dia mau.',
  senterElsewhere: 'Senter menyala, tapi tidak ada yang istimewa terlihat di sana.',
  keyElsewhere: 'Kunci ini cuma cocok di satu tempat: gembok pintu warung.',
  bareHandsCat: 'Kuangkat Kiko pelan-pelan... dia mencakarku pelan-pelan juga. Kami seri. Harus ada cara yang lebih enak — untuk kami berdua.',
  bareHandsSack: 'Karungnya berat dan ada kucing di atasnya. Kucing dulu, karung kemudian.',
};

// The hint ladder, in the order the puzzle wants to be solved. The hint
// button walks this list according to the flags the player already has.
export const HINTS = [
  { need: null, text: 'Petunjuk: Bicaralah dengan Bu Sari di meja pojok. Pelanggan terakhir biasanya melihat segalanya.' },
  { need: 'metSari', text: 'Petunjuk: Kiko membawa benda berkilau ke karung beras. Tapi etalase mungkin menyimpan bukti lain — periksa dengan cahaya.' },
  { need: 'clueFound', text: 'Petunjuk: Nyalakan radio tua itu. Ada satu bunyi yang selalu membangunkan Kiko.' },
  { need: 'radioHeard', text: 'Petunjuk: Kiko sudah bangun. Sekarang beri dia kerupuk dari inventarismu — klik kerupuk, lalu klik Kiko.' },
  { need: 'catFed', text: 'Petunjuk: Kiko sudah pindah. Periksa karung berasnya — kuncinya berkilau di bawah sana.' },
  { need: 'hasKey', text: 'Petunjuk: Kuncinya sudah di tanganmu. Pakai pada gembok di pintu warung.' },
];

export const WIN_LINES = [
  { who: 'raka', text: 'Klik. Terkunci.' },
  { who: 'tono', text: 'Warung aman. Sampai besok, Nak. Dan Kiko — besok kita bicara soal hobi barumu.' },
];
export const WIN_TITLE = 'WARUNG AMAN';
export const WIN_SUB = 'Sampai besok.';
