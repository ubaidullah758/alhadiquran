import { Worksheet } from '../types';

export const WORKSHEETS_DATA: Worksheet[] = [
  {
    id: 'ws-arabic-alphabet-trace',
    title: 'Arabic Letters Tracing & Animal Phonics',
    category: 'arabic-alphabet',
    ageGroup: 'Ages 4-7',
    topic: 'Letter Shapes & Stroke Direction',
    difficulty: 'Beginner',
    totalPages: 4,
    pagesCount: '4 Pages PDF',
    previewArabic: 'ا ب ت ث ج ح خ د',
    icon: 'PenTool',
    color: 'emerald',
    highlights: ['Dotted Stroke Guides', 'Phonics Animal Cards', 'Directional Arrows'],
    description: 'Master right-to-left Arabic letter formation. Includes dotted letter lines, stroke directions, and delightful phonics associations like Alif for Asad 🦁 and Baa for Bayt 🏠.',
    contentPreview: {
      instructions: 'Trace each Arabic letter along the dotted lines from top to bottom and right to left. Say the sound out loud as you trace!',
      questions: [
        { type: 'trace', prompt: 'Trace and pronounce Alif (ا) like in Asad (Lion 🦁)', arabicText: 'ا', transliteration: 'Alif • Ah' },
        { type: 'trace', prompt: 'Trace and pronounce Baa (ب) with 1 dot below like in Bayt (House 🏠)', arabicText: 'ب', transliteration: 'Baa • Bah' },
        { type: 'trace', prompt: 'Trace and pronounce Taa (ت) with 2 dots above like in Tamr (Dates 🌴)', arabicText: 'ت', transliteration: 'Taa • Tah' },
        { type: 'trace', prompt: 'Trace and pronounce Thaa (ث) with 3 dots above like in Thawb (Garment 👘)', arabicText: 'ث', transliteration: 'Thaa • Thah' },
        { type: 'trace', prompt: 'Trace and pronounce Jeem (ج) with 1 belly dot like in Jamal (Camel 🐪)', arabicText: 'ج', transliteration: 'Jeem • Jah' }
      ]
    }
  },
  {
    id: 'ws-noorani-qaida-vowels',
    title: 'Harakat (Short Vowels) & Word Blending',
    category: 'noorani-qaida',
    ageGroup: 'Ages 5-9',
    topic: 'Fatha, Kasra, Damma & Sukoon',
    difficulty: 'Beginner',
    totalPages: 5,
    pagesCount: '5 Pages PDF',
    previewArabic: 'دَرَسَ • كَتَبَ • رَزَقَ',
    icon: 'BookOpen',
    color: 'blue',
    highlights: ['Vowel Sound Puzzles', '3-Letter Word Blending', 'Self-Check Key'],
    description: 'Learn how the three short vowel marks (Fatha, Kasra, Damma) change Arabic sounds, followed by connecting letters into authentic 3-letter Quranic words.',
    contentPreview: {
      instructions: 'Match each vowelled letter to its correct phonetic sound, then blend the 3 letters to pronounce the complete word.',
      questions: [
        { type: 'match', prompt: 'بَ (Baa with Fatha above)', options: ['Ba', 'Bi', 'Bu'], answer: 'Ba' },
        { type: 'match', prompt: 'بِ (Baa with Kasra below)', options: ['Ba', 'Bi', 'Bu'], answer: 'Bi' },
        { type: 'match', prompt: 'بُ (Baa with Damma above)', options: ['Ba', 'Bi', 'Bu'], answer: 'Bu' },
        { type: 'fill-blank', prompt: 'Blend the sounds: دَ + رَ + سَ = ___ (Da-Ra-Sa: He studied)', answer: 'دَرَسَ' },
        { type: 'fill-blank', prompt: 'Blend the sounds: كَ + تَ + بَ = ___ (Ka-Ta-Ba: He wrote)', answer: 'كَتَبَ' }
      ]
    }
  },
  {
    id: 'ws-salah-steps-wudu',
    title: 'Wudu Steps & Salah Sequence Illustrated',
    category: 'salah',
    ageGroup: 'Ages 5-12',
    topic: 'Purification & Daily Prayer',
    difficulty: 'Beginner',
    totalPages: 4,
    pagesCount: '4 Pages PDF',
    previewArabic: 'الله أكبر • ركوع • سجود',
    icon: 'CheckCircle2',
    color: 'teal',
    highlights: ['Step-by-Step Illustrations', 'Wudu 7-Step Checklist', 'Salah Postures Cut-Out'],
    description: 'A visual step-by-step printable covering the 7 steps of Wudu followed by the 8 sacred postures of Salah with authentic phrases and English meanings.',
    contentPreview: {
      instructions: 'Review the steps of purification (Wudu) and prayer (Salah). Complete the numbered sequences.',
      questions: [
        { type: 'fill-blank', prompt: 'Step 1 of Wudu: Make Niyyah (intention) and wash both ___ 3 times.', answer: 'Hands' },
        { type: 'fill-blank', prompt: 'Step 2: Rinse your mouth and gently rinse your ___ 3 times.', answer: 'Nose' },
        { type: 'fill-blank', prompt: 'Step 3: Wash your entire ___ from forehead to chin.', answer: 'Face' },
        { type: 'multiple-choice', prompt: 'What do we say when bowing in Ruku?', options: ['Subhana Rabbiyal \'Azeem', 'Subhana Rabbiyal A\'la', 'Allahu Akbar', 'Sami\' Allahu Liman Hamidah'], answer: 'Subhana Rabbiyal \'Azeem' },
        { type: 'multiple-choice', prompt: 'What do we say while in Sujood (prostration)?', options: ['Subhana Rabbiyal A\'la', 'Subhana Rabbiyal \'Azeem', 'Astaghfirullah', 'Alhamdulillah'], answer: 'Subhana Rabbiyal A\'la' }
      ]
    }
  },
  {
    id: 'ws-daily-duas-matching',
    title: 'My Daily Masnoon Duas Activity Pack',
    category: 'duas',
    ageGroup: 'Ages 4-11',
    topic: 'Sunnah Supplications with Meaning',
    difficulty: 'Beginner',
    totalPages: 6,
    pagesCount: '6 Pages PDF',
    previewArabic: 'بِسْمِ اللَّهِ • الْحَمْدُ لِلَّهِ',
    icon: 'Heart',
    color: 'rose',
    highlights: ['Authentic Hadith References', 'English Transliterations', 'Bedside Dua Placard'],
    description: 'Bright, kid-friendly flashcard-style worksheets for essential daily Sunnah Duas: before eating, after eating, waking up, bedtime, leaving home, and honoring parents.',
    contentPreview: {
      instructions: 'Connect each everyday situation to the authentic Sunnah Dua taught by Prophet Muhammad (ﷺ).',
      questions: [
        { type: 'match', prompt: 'Before eating food or drinking water:', arabicText: 'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيْمِ', transliteration: 'Bismillahi-r-Rahmani-r-Raheem', answer: 'Dua Before Eating' },
        { type: 'match', prompt: 'After finishing your meal with gratitude:', arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا', transliteration: 'Alhamdulillahilladhi at\'amana wa saqana', answer: 'Dua After Eating' },
        { type: 'match', prompt: 'Before going to sleep at night:', arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', transliteration: 'Bismika Allahumma amutu wa ahya', answer: 'Bedtime Dua' },
        { type: 'match', prompt: 'Praying for our loving parents:', arabicText: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', transliteration: 'Rabbi-rhamhuma kama rabbayani sagheera', answer: 'Dua for Parents' }
      ]
    }
  },
  {
    id: 'ws-five-pillars-tree',
    title: 'The 5 Pillars of Islam Activity Tree',
    category: 'pillars',
    ageGroup: 'Ages 5-12',
    topic: 'Creed, Worship & Community',
    difficulty: 'Beginner',
    totalPages: 3,
    pagesCount: '3 Pages PDF',
    previewArabic: 'شهادة • صلاة • زكاة • صوم • حج',
    icon: 'Shield',
    color: 'amber',
    highlights: ['Cut-and-Paste Pillars Tree', 'Coloring Shields', 'Meaning Matching'],
    description: 'An engaging cut-and-paste activity tree illustrating Shahadah (Faith), Salah (Prayer), Zakat (Charity), Sawm (Fasting), and Hajj (Pilgrimage) with practical examples.',
    contentPreview: {
      instructions: 'Arrange the 5 Pillars in their foundational order from 1 to 5 and match each pillar with what it teaches us.',
      questions: [
        { type: 'multiple-choice', prompt: 'Pillar 1: The Shahadah is the testimony that:', options: ['There is no god worthy of worship except Allah, and Muhammad is His Messenger', 'We must fast every month', 'We must pray 10 times a day'], answer: 'There is no god worthy of worship except Allah, and Muhammad is His Messenger' },
        { type: 'multiple-choice', prompt: 'Pillar 2: How many obligatory Salahs do Muslims perform each day?', options: ['5 Prayers (Fajr, Dhuhr, Asr, Maghrib, Isha)', '3 Prayers', '7 Prayers'], answer: '5 Prayers (Fajr, Dhuhr, Asr, Maghrib, Isha)' },
        { type: 'multiple-choice', prompt: 'Pillar 3: Zakat is given to:', options: ['Purify wealth and help the poor and needy', 'Buy toys for ourselves', 'Build taller skyscrapers'], answer: 'Purify wealth and help the poor and needy' }
      ]
    }
  },
  {
    id: 'ws-ramadan-tracker-deeds',
    title: 'Ramadan 30-Day Good Deeds & Fasting Tracker',
    category: 'ramadan',
    ageGroup: 'Ages 5-15',
    topic: 'Fasting, Taraweeh, Quran & Kindness',
    difficulty: 'Beginner',
    totalPages: 5,
    pagesCount: '5 Pages PDF',
    previewArabic: 'رَمَضَانُ كَرِيمٌ • صِيَامٌ وَقِيَامٌ',
    icon: 'Moon',
    color: 'purple',
    highlights: ['30 Printable Lanterns to Color', 'Daily Kindness Goals', 'Quran Juz Progress Chart'],
    description: 'A 30-day interactive Ramadan chart. Color a lantern for each completed fast or good deed, track daily prayers, and complete the 30 daily Sunnah kindness challenges.',
    contentPreview: {
      instructions: 'Color one lantern each day of Ramadan when you perform your prayers and complete your daily kindness goal!',
      questions: [
        { type: 'coloring-prompt', prompt: 'Day 1: Recite Surah Al-Fatiha with your family and help set the Iftar table.' },
        { type: 'coloring-prompt', prompt: 'Day 10: Give charity (Sadaqah) from your pocket money to put a smile on someone\'s face.' },
        { type: 'coloring-prompt', prompt: 'Day 20: Recite Ayat al-Kursi and memorize its beautiful meaning.' },
        { type: 'coloring-prompt', prompt: 'Day 27: Seek Laylat al-Qadr with the blessed Dua: Allahumma innaka \'afuwwun tuhibbul \'afwa fa\'fu \'anni.' }
      ]
    }
  },
  {
    id: 'ws-tajweed-noon-sakinah',
    title: 'Rules of Noon Sakinah & Tanween Chart',
    category: 'tajweed',
    ageGroup: 'Ages 8-Adult',
    topic: 'Izhar, Idgham, Iqlab & Ikhfa',
    difficulty: 'Intermediate',
    totalPages: 5,
    pagesCount: '5 Pages PDF',
    previewArabic: 'إِظْهَار • إِدْغَام • إِقْلَاب • إِخْفَاء',
    icon: 'Award',
    color: 'emerald',
    highlights: ['Color-Coded Letter Charts', 'Ayah Examples from Juz Amma', 'Tajweed Rule Flowchart'],
    description: 'Master the 4 golden rules of Noon Sakinah and Tanween with color-coded charts, throat letter mnemonics (Izhar), Yarmaloon letters (Idgham), and practical Juz Amma verses.',
    contentPreview: {
      instructions: 'Identify which Tajweed rule applies to the highlighted Noon Sakinah or Tanween in each Quranic phrase.',
      questions: [
        { type: 'multiple-choice', prompt: 'مِنْ خَوْفٍ (Min Khawf) - Letter Kha is a throat letter (حلقي):', options: ['Izhar Halqi (Clear pronunciation without Ghunnah)', 'Idgham with Ghunnah', 'Ikhfa', 'Iqlab'], answer: 'Izhar Halqi (Clear pronunciation without Ghunnah)' },
        { type: 'multiple-choice', prompt: 'مَن يَقُولُ (May Yaqool) - Letter Yaa follows Noon Sakinah (يَرْمَلُون):', options: ['Idgham with Ghunnah', 'Izhar', 'Iqlab', 'Qalqalah'], answer: 'Idgham with Ghunnah' },
        { type: 'multiple-choice', prompt: 'مِن بَعْدِ (Mim Ba\'d) - Letter Baa follows Noon Sakinah:', options: ['Iqlab (Transforming Noon to a subtle Meem)', 'Idgham without Ghunnah', 'Izhar', 'Tafkheem'], answer: 'Iqlab (Transforming Noon to a subtle Meem)' },
        { type: 'multiple-choice', prompt: 'مِن قَبْلُ (Min Qabl) - Letter Qaaf follows Noon Sakinah:', options: ['Ikhfa Haqiqi (Hiding sound with nasalization)', 'Izhar', 'Iqlab', 'Idgham'], answer: 'Ikhfa Haqiqi (Hiding sound with nasalization)' }
      ]
    }
  },
  {
    id: 'ws-islamic-manners-scenario',
    title: 'Islamic Manners & Akhlaq Scenario Cards',
    category: 'manners',
    ageGroup: 'Ages 6-13',
    topic: 'Kindness, Truthfulness, Respect & Sharing',
    difficulty: 'Beginner',
    totalPages: 4,
    pagesCount: '4 Pages PDF',
    previewArabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ',
    icon: 'Smile',
    color: 'sky',
    highlights: ['Real-Life Dilemma Cards', 'Sunnah Solutions', 'Badge of Good Character'],
    description: 'Fun real-life dilemma cards teaching kids how to react with Sunnah manners when angry, how to share with siblings, respecting parents, and speaking the truth with love.',
    contentPreview: {
      instructions: 'Read each daily situation and select the action that follows the beautiful character of our Prophet Muhammad (ﷺ).',
      questions: [
        { type: 'multiple-choice', prompt: 'Your younger brother accidentally spills juice on your homework. What is the Sunnah response?', options: ['Forgive him patiently, smile, and gently clean it together', 'Yell loudly and break his toys in revenge', 'Complain angrily and stop speaking to him'], answer: 'Forgive him patiently, smile, and gently clean it together' },
        { type: 'multiple-choice', prompt: 'Your parents call you while you are in the middle of a fun video game:', options: ['Pause the game immediately with a joyful "Labbaik" and answer them', 'Ignore their call until the game is finished', 'Pretend you didn\'t hear them'], answer: 'Pause the game immediately with a joyful "Labbaik" and answer them' },
        { type: 'multiple-choice', prompt: 'You notice a new student at school sitting alone during lunchtime:', options: ['Walk over with a warm smile, greet them with "Salam", and invite them to sit with you', 'Point and laugh with friends', 'Ignore them'], answer: 'Walk over with a warm smile, greet them with "Salam", and invite them to sit with you' }
      ]
    }
  },
  {
    id: 'ws-names-of-allah-trace',
    title: 'Asma-ul-Husna (Names of Allah) Tracing Pack',
    category: 'quran',
    ageGroup: 'Ages 6-14',
    topic: 'Divine Attributes & Character Reflection',
    difficulty: 'Beginner',
    totalPages: 6,
    pagesCount: '6 Pages PDF',
    previewArabic: 'الرَّحْمَٰنُ • الرَّحِيمُ • الْمَلِكُ • الْقُدُّوسُ',
    icon: 'Sparkles',
    color: 'emerald',
    highlights: ['Calligraphic Outlines', 'English Translations', 'Spiritual Reflection Prompts'],
    description: 'Beautiful large calligraphy outlines of the Most Beautiful Names of Allah (Ar-Rahman, Ar-Raheem, Al-Malik, Al-Quddus, As-Salam) with tracing guides and heart reflections.',
    contentPreview: {
      instructions: 'Trace the sacred Arabic calligraphy of Allah\'s names and connect their meanings to your daily life.',
      questions: [
        { type: 'fill-blank', prompt: 'الرَّحْمَٰن (Ar-Rahman) means The Exceedingly ___ whose kindness surrounds all creation.', answer: 'Compassionate / Merciful' },
        { type: 'fill-blank', prompt: 'السَّلَام (As-Salam) means The Source of ___ and Perfection.', answer: 'Peace' },
        { type: 'multiple-choice', prompt: 'When we know Allah is Al-Baseer (The All-Seeing), it inspires us to:', options: ['Always do good deeds even when no one else is watching', 'Be fearful without reason', 'Only be polite in public'], answer: 'Always do good deeds even when no one else is watching' }
      ]
    }
  },
  {
    id: 'ws-seerah-prophet-stories',
    title: 'Prophet Muhammad (ﷺ) Seerah Timeline Activity',
    category: 'seerah',
    ageGroup: 'Ages 7-14',
    topic: 'Life Milestones, Cave Hira & Hijrah',
    difficulty: 'Intermediate',
    totalPages: 4,
    pagesCount: '4 Pages PDF',
    previewArabic: 'مُحَمَّدٌ رَسُولُ اللَّهِ ﷺ',
    icon: 'Compass',
    color: 'indigo',
    highlights: ['Historical Timeline Map', 'Milestone Fill-Ins', 'Sahabah Character Spotlight'],
    description: 'Trace the inspiring milestones of the Prophet\'s life: the Year of the Elephant, the trust of Al-Ameen, the revelation of Iqra in Cave Hira, and the Hijrah to Madinah.',
    contentPreview: {
      instructions: 'Fill in the historical milestones of the blessed Seerah in chronological order.',
      questions: [
        { type: 'fill-blank', prompt: 'The Prophet (ﷺ) was born in Makkah in 570 CE, historically known as the Year of the ___.', answer: 'Elephant (Am al-Fil)' },
        { type: 'fill-blank', prompt: 'Even before Prophethood, the people of Makkah called Muhammad (ﷺ) As-Sadiq and Al-___ because of his honesty.', answer: 'Ameen (The Trustworthy)' },
        { type: 'fill-blank', prompt: 'The first word revealed by Angel Jibreel in Cave Hira was ___ (Read!).', answer: 'Iqra' },
        { type: 'fill-blank', prompt: 'The faithful companion who traveled with the Prophet during the Hijrah journey was Sayyiduna ___.', answer: 'Abu Bakr As-Siddiq (RA)' }
      ]
    }
  }
];
