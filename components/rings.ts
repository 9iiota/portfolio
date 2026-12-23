// The data on the dial.

// Surah Al-Ma’un, with the start of each verse in seconds as stored in the
// video app. The text ends at `end`, the recording at `length`.
export const recitation = {
  length: 45.557,
  end: 43.395,
  verses: [
    { start: 0.091, text: 'أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ' },
    { start: 4.854, text: 'فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ' },
    { start: 11.432, text: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ' },
    { start: 18.235, text: 'فَوَيْلٌ لِّلْمُصَلِّينَ' },
    { start: 21.25, text: 'ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ' },
    { start: 29.159, text: 'ٱلَّذِينَ هُمْ يُرَآءُونَ' },
    { start: 37.889, text: 'وَيَمْنَعُونَ ٱلْمَاعُونَ' },
  ],
};

// Rotterdam in late December, from the extension. In hours.
export const prayers = [
  { name: 'Fajr', at: 6 + 42 / 60 },
  { name: 'Sun', at: 8 + 41 / 60 },
  { name: 'Dhuhr', at: 12 + 45 / 60 },
  { name: 'Asr', at: 14 + 21 / 60 },
  { name: 'Maghrib', at: 16 + 40 / 60 },
  { name: 'Isha', at: 18 + 25 / 60 },
];

export const firstYear = 2020;
export const years = 8;
