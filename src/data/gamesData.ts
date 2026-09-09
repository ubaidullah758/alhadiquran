export interface GameDefinition {
  id: string;
  slug: string;
  title: string;
  category: string;
  ageRange: string;
  description: string;
  icon: string;
  badge: string;
}

export type IslamicGame = GameDefinition;

// Re-export 3D Flip Card definitions & decks
export type { FlipCardItem } from './flipCardDecks';
export { FLIP_CARD_DECKS } from './flipCardDecks';

export const KIDS_GAMES_LIST: GameDefinition[] = [
  {
    id: 'flip-cards-study',
    slug: 'flip-cards',
    title: '3D Interactive Flip Study Cards',
    category: 'Interactive Flipping Cards',
    ageRange: 'All Ages',
    description: 'Realistic 3D physical flip cards for Salah Steps, Wudu Steps, 40 Ahadith, Seerah, Ramadan, Manners, Quizzes, Alphabet & Duas.',
    icon: 'Sparkles',
    badge: '★ 3D Flip Cards'
  },
  {
    id: 'islamic-memory-game',
    slug: 'memory-match',
    title: '3D Memory Card Flip Match',
    category: 'Visual Memory & Focus',
    ageRange: 'Ages 4-12',
    description: 'Flip pairs of 3D cards to find matching sacred Islamic symbols, Arabic animal alphabet, and Sunnah good deeds with sound effects.',
    icon: 'Layers',
    badge: '★ Memory Flip Match'
  },
  {
    id: 'salah-order-game',
    slug: 'salah-order',
    title: 'Step-by-Step Salah Sequence',
    category: 'Prayer & Fiqh',
    ageRange: 'Ages 5-14',
    description: 'Sequence the 8 physical postures of Salah from Takbeer Tahreemah, Qiyam, Ruku, Sujood to Salam.',
    icon: 'Activity',
    badge: 'Step Sequence'
  },
  {
    id: 'wudu-order-game',
    slug: 'wudu-order',
    title: 'Step-by-Step Wudu Sequence',
    category: 'Purification & Sunnah',
    ageRange: 'Ages 4-12',
    description: 'Arrange the 8 sacred steps of Wudu from Niyyah, washing hands, mouth, nose, face, arms, head to feet in correct Sunnah order.',
    icon: 'Droplets',
    badge: '★ Wudu Steps'
  },
  {
    id: 'five-pillars-game',
    slug: 'five-pillars',
    title: '5 Pillars of Islam Tower',
    category: 'Pillars & Creed',
    ageRange: 'Ages 4-12',
    description: 'Stack and arrange the Five Pillars of Islam in the correct sacred order with Arabic names and meanings.',
    icon: 'Shield',
    badge: 'Tower Builder'
  },
  {
    id: 'match-the-dua-game',
    slug: 'match-dua',
    title: 'Daily Masnoon Dua Matcher',
    category: 'Supplications',
    ageRange: 'Ages 5-12',
    description: 'Connect everyday moments (eating, sleeping, leaving home, sneezing) with their authentic Sunnah Duas.',
    icon: 'HeartHandshake',
    badge: 'Matching Pairs'
  },
  {
    id: 'quran-ayah-puzzle',
    slug: 'quran-ayah-puzzle',
    title: 'Quran Ayah Order Puzzle',
    category: 'Quran & Recitation',
    ageRange: 'Ages 6-14',
    description: 'Assemble sacred Ayahs of Surah Al-Ikhlas and Surah Al-Kawthar in divine sequential order with translation and audio.',
    icon: 'BookOpen',
    badge: '★ Ayah Puzzle'
  },
  {
    id: 'ramadan-adventure-game',
    slug: 'ramadan-adventure',
    title: 'Ramadan Daily Sunnah Quest',
    category: 'Ramadan & Fasting',
    ageRange: 'Ages 5-14',
    description: 'Journey through a blessed day in Ramadan from Suhoor, Fajr, good manners, secret charity to joyful Iftar earning Hasanat.',
    icon: 'Moon',
    badge: '★ Ramadan Quest'
  },
  {
    id: 'islamic-manners-game',
    slug: 'manners-game',
    title: 'Good Deeds & Akhlaq Choices',
    category: 'Akhlaq & Character',
    ageRange: 'Ages 4-12',
    description: 'Solve real-life scenarios by choosing the kind Sunnah action: sharing, respecting parents, and smiling.',
    icon: 'Smile',
    badge: 'Scenario Choice'
  },
  {
    id: 'quran-vocab-game',
    slug: 'quran-vocab',
    title: 'Quran Vocabulary Match',
    category: 'Language & Meaning',
    ageRange: 'Ages 7-15',
    description: 'Match frequent Quranic words (Jannah, Noor, Rahmah, Kitab, Qalb) with their English translations.',
    icon: 'Languages',
    badge: 'Word Match'
  },
  {
    id: 'kids-quiz-game',
    slug: 'kids-speed-quiz',
    title: 'Kids Fast Quran Quiz',
    category: 'General Knowledge',
    ageRange: 'Ages 5-13',
    description: 'Beat the clock answering fun, exciting questions about Prophets, Holy Quran, and sacred places.',
    icon: 'Award',
    badge: 'Speed Quiz'
  }
];

export const FIVE_PILLARS_DATA = [
  { order: 1, nameArabic: 'الشهادة', nameEnglish: 'Shahadah', meaning: 'Declaration of Faith (There is no god but Allah, and Muhammad is His Messenger)' },
  { order: 2, nameArabic: 'الصلاة', nameEnglish: 'Salah', meaning: 'Five Daily Obligatory Prayers facing the Qibla' },
  { order: 3, nameArabic: 'الزكاة', nameEnglish: 'Zakat', meaning: 'Giving annual charity to purify wealth and help the poor' },
  { order: 4, nameArabic: 'الصوم', nameEnglish: 'Sawm', meaning: 'Fasting from dawn to dusk during the month of Ramadan' },
  { order: 5, nameArabic: 'الحج', nameEnglish: 'Hajj', meaning: 'Pilgrimage to the Holy House of Allah in Makkah once in a lifetime' }
];

export const SALAH_STEPS_DATA = [
  { step: 1, name: 'Takbeer Tahreemah', arabic: 'الله أكبر', desc: 'Raise hands to earlobes/shoulders and say Allahu Akbar' },
  { step: 2, name: 'Qiyam (Standing)', arabic: 'قراءة الفاتحة والسورة', desc: 'Fold hands, recite Thana, Surah Al-Fatihah, and another Surah' },
  { step: 3, name: 'Ruku (Bowing)', arabic: 'ركوع', desc: 'Bow with flat back, reciting Subhana Rabbiyal \'Azeem 3 times' },
  { step: 4, name: 'Qawmah (Standing Up)', arabic: 'سمع الله لمن حمده', desc: 'Stand straight saying Sami\' Allahu Liman Hamidah, Rabbana Lakal Hamd' },
  { step: 5, name: 'Sujood (Prostration)', arabic: 'سجود', desc: 'Prostrate on 7 limbs, saying Subhana Rabbiyal A\'la 3 times' },
  { step: 6, name: 'Jalsah (Sitting between Sujood)', arabic: 'جلسة', desc: 'Sit calmly and say Rabbi-ghfir lee' },
  { step: 7, name: 'Tashahhud & Durood', arabic: 'تشهد وصلوات', desc: 'Sit and recite At-Tahiyyat, Durood Ibrahim, and Dua' },
  { step: 8, name: 'Tasleem (Salam)', arabic: 'السلام عليكم ورحمة الله', desc: 'Turn head right and left saying Assalamu Alaikum wa Rahmatullah' }
];

export const WUDU_STEPS_DATA = [
  { step: 1, name: 'Niyyah & Bismillah', arabic: 'النية والتسمية', desc: 'Make pure intention in the heart and begin by saying Bismillah' },
  { step: 2, name: 'Wash Both Hands 3x', arabic: 'غسل اليدين', desc: 'Wash hands thoroughly up to wrists, passing fingers through each other' },
  { step: 3, name: 'Rinse Mouth 3x', arabic: 'المضمضة', desc: 'Rinse mouth thoroughly with right hand to cleanse teeth and palate' },
  { step: 4, name: 'Cleanse Nose 3x', arabic: 'الاستنشاق والاستنثار', desc: 'Sniff water gently into nostrils and blow out using left hand' },
  { step: 5, name: 'Wash Entire Face 3x', arabic: 'غسل الوجه', desc: 'Wash face completely from hairline to chin, and from ear to ear' },
  { step: 6, name: 'Wash Arms to Elbows 3x', arabic: 'غسل اليدين للمرفقين', desc: 'Wash right arm including elbow 3 times, then repeat for left arm' },
  { step: 7, name: 'Masah of Head & Ears', arabic: 'مسح الرأس والأذنين', desc: 'Wipe moist hands over head from front to back, and wipe ears once' },
  { step: 8, name: 'Wash Feet to Ankles 3x', arabic: 'غسل الرجلين للكعبين', desc: 'Wash right foot including heels and ankles 3 times, then left foot' }
];

export const QURAN_AYAH_PUZZLE_DATA = [
  {
    id: 'ikhlas',
    surahName: 'Surah Al-Ikhlas (The Sincerity)',
    surahNumber: 112,
    rewardFact: 'Equal in spiritual weight to one-third of the entire Holy Quran!',
    ayahs: [
      { order: 1, arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ', transliteration: 'Qul Huwallāhu Ahad', translation: 'Say: He is Allah, the One.' },
      { order: 2, arabic: 'اللّٰهُ الصَّمَدُ', transliteration: 'Allāhus-Samad', translation: 'Allah, the Eternal Refuge.' },
      { order: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', transliteration: 'Lam yalid wa lam yūlad', translation: 'He neither begets nor is born,' },
      { order: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', transliteration: 'Wa lam yakun lahū kufuwan ahad', translation: 'Nor is there to Him any equivalent.' }
    ]
  },
  {
    id: 'kawthar',
    surahName: 'Surah Al-Kawthar (The Abundance)',
    surahNumber: 108,
    rewardFact: 'The shortest Surah in the Quran, promising the celestial river of Jannah!',
    ayahs: [
      { order: 1, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', transliteration: 'Innā a\'taynākal-kawthar', translation: 'Indeed, We have granted you the Abundance.' },
      { order: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', transliteration: 'Fasalli li-Rabbika wan-har', translation: 'So pray to your Lord and offer sacrifice.' },
      { order: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', transliteration: 'Inna shāni\'aka huwal-abtar', translation: 'Indeed, your enemy is the one cut off.' }
    ]
  }
];

export const RAMADAN_ADVENTURE_DATA = [
  {
    id: 'r1',
    timeSlot: 'Pre-Dawn (Suhoor)',
    title: 'Blessed Suhoor with Family',
    arabic: 'بَرَكَةُ السَّحُور',
    task: 'Wake up with family before Fajr Azan, eat sweet dates and drink cool water with Bismillah.',
    hasanat: 20,
    icon: '🌙'
  },
  {
    id: 'r2',
    timeSlot: 'Morning (Fajr & Recitation)',
    title: 'Fajr Prayer & Quran Tilawat',
    arabic: 'صَلَاةُ الْفَجْرِ وَالتِّلَاوَة',
    task: 'Pray Fajr on time with devotion and recite at least 10 verses of the Quran with Tajweed.',
    hasanat: 25,
    icon: '📖'
  },
  {
    id: 'r3',
    timeSlot: 'Midday (Akhlaq & Fasting)',
    title: 'Guard the Tongue & Help Friends',
    arabic: 'حِفْظُ اللِّسَانِ وَالسِّيَام',
    task: 'Avoid harsh words, control temper with patience ("Inni Sa\'im"), and share a smile with classmates.',
    hasanat: 20,
    icon: '😊'
  },
  {
    id: 'r4',
    timeSlot: 'Late Afternoon (Asr)',
    title: 'Secret Sadaqah Charity',
    arabic: 'الصَّدَقَةُ فِي سَبِيلِ اللّٰه',
    task: 'Put spare coins into the charity box to help purchase Iftar meals for needy families.',
    hasanat: 30,
    icon: '🪙'
  },
  {
    id: 'r5',
    timeSlot: 'Sunset (Iftar Time)',
    title: 'Set Table & Make Iftar Dua',
    arabic: 'إِعْدَادُ مَائِدَةِ الْإِفْطَار',
    task: 'Help parents set the Iftar table, serve cool water, and recite the Sunnah Dua with joy at Maghrib.',
    hasanat: 25,
    icon: '🌴'
  },
  {
    id: 'r6',
    timeSlot: 'Night (Taraweeh Devotion)',
    title: 'Taraweeh Night Prayers',
    arabic: 'قِيَامُ اللَّيْلِ وَالتَّرَاوِيح',
    task: 'Pray Isha and Taraweeh at the mosque or with family, listening peacefully to Allah\'s words.',
    hasanat: 30,
    icon: '🕌'
  }
];

export const DUA_MATCH_DATA = [
  { situation: 'Before Eating Food', duaArabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ', transliteration: 'Bismillahi-r-Rahman', meaning: 'In the Name of Allah' },
  { situation: 'After Finishing a Meal', duaArabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا', transliteration: 'Alhamdulillahilladhi at\'amana', meaning: 'Praise be to Allah who fed us and gave us drink' },
  { situation: 'Before Sleeping at Night', duaArabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', transliteration: 'Bismika Allahumma amutu wa ahya', meaning: 'In Your Name, O Allah, I live and die' },
  { situation: 'When Leaving Home', duaArabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ', transliteration: 'Bismillahi tawakkaltu \'alallah', meaning: 'In the Name of Allah, I place my trust in Allah' },
  { situation: 'When Sneezing', duaArabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', meaning: 'All praise is for Allah' },
  { situation: 'Asking for Knowledge', duaArabic: 'رَبِّ زِدْنِي عِلْمًا', transliteration: 'Rabbi Zidni \'Ilma', meaning: 'My Lord, increase me in knowledge' }
];

export const MEMORY_CARD_THEMES = {
  symbols: [
    { id: 'kaaba', name: 'The Kaaba', emoji: '🕋', tag: 'Holy Sanctuary in Makkah' },
    { id: 'quran', name: 'Holy Quran', emoji: '📖', tag: 'Book of Allah' },
    { id: 'crescent', name: 'Crescent Moon', emoji: '🌙', tag: 'Islamic Calendar' },
    { id: 'mosque', name: 'Mosque Minaret', emoji: '🕌', tag: 'House of Worship' },
    { id: 'tasbih', name: 'Prayer Beads', emoji: '📿', tag: 'Dhikr & Tasbih' },
    { id: 'dates', name: 'Sweet Dates', emoji: '🌴', tag: 'Sunnah Fruit' },
    { id: 'lantern', name: 'Fanous Lantern', emoji: '🏮', tag: 'Ramadan Light' },
    { id: 'rehal', name: 'Wooden Rehal', emoji: '📜', tag: 'Quran Stand' }
  ],
  animals: [
    { id: 'lion', name: 'Asad (Lion)', emoji: '🦁', tag: 'Letter Alif' },
    { id: 'camel', name: 'Jamal (Camel)', emoji: '🐪', tag: 'Letter Jeem' },
    { id: 'elephant', name: 'Feel (Elephant)', emoji: '🐘', tag: 'Surah Al-Feel' },
    { id: 'fish', name: 'Hoot (Whale/Fish)', emoji: '🐋', tag: 'Prophet Yunus' },
    { id: 'bird', name: 'Tayr (Bird)', emoji: '🐦', tag: 'Allah\'s Creation' },
    { id: 'bee', name: 'Nahl (Honeybee)', emoji: '🐝', tag: 'Surah An-Nahl' },
    { id: 'sheep', name: 'Khabsh (Sheep)', emoji: '🐑', tag: 'Eid al-Adha' },
    { id: 'horse', name: 'Faras (Horse)', emoji: '🐎', tag: 'Surah Al-Adiyat' }
  ],
  gooddeeds: [
    { id: 'smile', name: 'Smiling Face', emoji: '😊', tag: 'Sadaqah (Charity)' },
    { id: 'bismillah', name: 'Bismillah', emoji: '🤲', tag: 'Starting with Allah' },
    { id: 'salam', name: 'Greeting Salam', emoji: '👋', tag: 'Spreading Peace' },
    { id: 'charity', name: 'Helping Needy', emoji: '🪙', tag: 'Giving Sadaqah' },
    { id: 'water', name: 'Drinking Sitting', emoji: '💧', tag: 'Sunnah of Drinking' },
    { id: 'parents', name: 'Loving Parents', emoji: '❤️', tag: 'Birr al-Walidayn' },
    { id: 'clean', name: 'Cleanliness', emoji: '🧼', tag: 'Half of Faith' },
    { id: 'tree', name: 'Planting a Tree', emoji: '🌱', tag: 'Ongoing Reward' }
  ]
};

export const ISLAMIC_GAMES_DATA = KIDS_GAMES_LIST;
