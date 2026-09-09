import { QuizCategory } from '../types';

export const QUIZ_CATEGORIES_DATA: QuizCategory[] = [
  {
    id: 'quran-quiz',
    slug: 'quran-quiz',
    title: 'Holy Quran Quiz',
    description: 'Test your knowledge of Quranic Surahs, revelations, Ayahs, and sacred themes.',
    icon: 'BookOpen',
    difficulty: 'Medium',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'q-1',
        question: 'Which Surah of the Holy Quran is known as the "Heart of the Quran"?',
        options: ['Surah Al-Baqarah', 'Surah Yaseen', 'Surah Al-Mulk', 'Surah Al-Kahf'],
        correctIndex: 1,
        explanation: 'Prophet Muhammad (ﷺ) said: "Everything has a heart, and the heart of the Quran is Yaseen." (Tirmidhi)'
      },
      {
        id: 'q-2',
        question: 'How many total Surahs (Chapters) are there in the Holy Quran?',
        options: ['112', '120', '114', '110'],
        correctIndex: 2,
        explanation: 'The Holy Quran consists of 114 Surahs, comprising 86 Makki Surahs and 28 Madani Surahs.'
      },
      {
        id: 'q-3',
        question: 'Which is the longest Surah in the Holy Quran?',
        options: ['Surah Ali \'Imran', 'Surah An-Nisa', 'Surah Al-Baqarah', 'Surah Al-Ma\'idah'],
        correctIndex: 2,
        explanation: 'Surah Al-Baqarah (The Cow) is the longest chapter with 286 verses and contains Ayat al-Kursi.'
      },
      {
        id: 'q-4',
        question: 'Which Surah does NOT begin with "Bismillah ir-Rahman ir-Rahim"?',
        options: ['Surah At-Tawbah', 'Surah Al-Anfal', 'Surah Al-Ikhlas', 'Surah Al-Fatiha'],
        correctIndex: 0,
        explanation: 'Surah At-Tawbah (Surah Bara\'at) does not start with Bismillah.'
      },
      {
        id: 'q-5',
        question: 'Which Surah contains Bismillah twice?',
        options: ['Surah An-Nahl', 'Surah An-Naml', 'Surah Maryam', 'Surah Al-Qasas'],
        correctIndex: 1,
        explanation: 'Surah An-Naml contains Bismillah at the beginning and in verse 30 in the letter from Prophet Sulaiman (AS).'
      },
      {
        id: 'q-6',
        question: 'In which sacred night was the Holy Quran first revealed?',
        options: ['Laylat al-Miraj', 'Laylat al-Bara\'at', 'Laylat al-Qadr', 'The 1st of Muharram'],
        correctIndex: 2,
        explanation: 'Allah says in Surah Al-Qadr: "Indeed, We sent the Quran down during the Night of Decree (Laylat al-Qadr)."'
      }
    ]
  },
  {
    id: 'salah-quiz',
    slug: 'salah-quiz',
    title: 'Salah (Prayer) Quiz',
    description: 'Assess your understanding of prayer conditions, Rak\'ahs, Wudu rules, and Sunnahs.',
    icon: 'Activity',
    difficulty: 'Easy',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'sq-1',
        question: 'How many compulsory (Fard) daily prayers are ordained for Muslims?',
        options: ['3', '4', '5', '7'],
        correctIndex: 2,
        explanation: 'The 5 obligatory prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha.'
      },
      {
        id: 'sq-2',
        question: 'How many Fard Rak\'ahs are there in the Fajr prayer?',
        options: ['4', '2', '3', '1'],
        correctIndex: 1,
        explanation: 'Fajr consists of 2 Sunnah Mu\'akkadah Rak\'ahs followed by 2 Fard Rak\'ahs.'
      },
      {
        id: 'sq-3',
        question: 'What do we say while bowing (Ruku) in Salah?',
        options: ['Subhana Rabbiyal A\'la', 'Subhana Rabbiyal Azeem', 'Sami\' Allahu Liman Hamidah', 'Allahu Akbar'],
        correctIndex: 1,
        explanation: 'In Ruku, we recite "Subhana Rabbiyal \'Azeem" (Glory be to my Lord, the Almighty) at least 3 times.'
      },
      {
        id: 'sq-4',
        question: 'What is the direction towards which Muslims face during prayer called?',
        options: ['Mihrab', 'Minbar', 'Qibla', 'Safa'],
        correctIndex: 2,
        explanation: 'The Qibla is the direction facing the Holy Kaaba in Makkah al-Mukarramah.'
      },
      {
        id: 'sq-5',
        question: 'Which nullifies Wudu (Ablution)?',
        options: ['Drinking water', 'Deep sleep lying down', 'Cutting hair', 'Taking a walk'],
        correctIndex: 1,
        explanation: 'Deep sleep where one loses consciousness of surroundings invalidates Wudu.'
      }
    ]
  },
  {
    id: 'seerah-quiz',
    slug: 'seerah-quiz',
    title: 'Seerah (Life of the Prophet) Quiz',
    description: 'Explore the blessed life, character, and milestones of Prophet Muhammad (ﷺ).',
    icon: 'Sparkles',
    difficulty: 'Medium',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'seq-1',
        question: 'In which blessed city was Prophet Muhammad (ﷺ) born?',
        options: ['Madinah', 'Jerusalem', 'Makkah', 'Taif'],
        correctIndex: 2,
        explanation: 'Prophet Muhammad (ﷺ) was born in Makkah in the Year of the Elephant (570 CE).'
      },
      {
        id: 'seq-2',
        question: 'What was the title given to Prophet Muhammad (ﷺ) by the people of Makkah before prophethood?',
        options: ['Al-Amin & As-Sadiq', 'Al-Farooq', 'As-Siddiq', 'Al-Ghazi'],
        correctIndex: 0,
        explanation: 'He was universally revered as As-Sadiq (The Truthful) and Al-Amin (The Trustworthy).'
      },
      {
        id: 'seq-3',
        question: 'Which cave did Prophet Muhammad (ﷺ) retreat to when he received the first revelation?',
        options: ['Cave Thawr', 'Cave Hira', 'Cave Uhud', 'Cave Safa'],
        correctIndex: 1,
        explanation: 'Angel Jibril (AS) visited him with the first verses of Surah Al-Alaq in Cave Hira on Mount Noor.'
      },
      {
        id: 'seq-4',
        question: 'Who was the first woman and the first person to embrace Islam?',
        options: ['Aisha bint Abi Bakr (RA)', 'Fatimah az-Zahra (RA)', 'Khadijah bint Khuwaylid (RA)', 'Asma bint Abi Bakr (RA)'],
        correctIndex: 2,
        explanation: 'Umm al-Mu\'minin Khadijah (RA) immediately comforted, believed in, and supported the Prophet (ﷺ).'
      },
      {
        id: 'seq-5',
        question: 'What was the historic migration from Makkah to Madinah called?',
        options: ['Isra', 'Hijrah', 'Hajj', 'Umrah'],
        correctIndex: 1,
        explanation: 'The Hijrah marked the turning point in Islamic history and begins the Islamic Hijri calendar.'
      }
    ]
  },
  {
    id: 'ramadan-quiz',
    slug: 'ramadan-quiz',
    title: 'Ramadan & Fasting Quiz',
    description: 'Learn the virtues, rulings, and blessings of the holy month of Ramadan.',
    icon: 'Moon',
    difficulty: 'Easy',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'rq-1',
        question: 'Ramadan is which month of the Islamic Hijri calendar?',
        options: ['7th Month', '8th Month', '9th Month', '12th Month'],
        correctIndex: 2,
        explanation: 'Ramadan is the 9th month of the Islamic lunar calendar, preceded by Sha\'ban and followed by Shawwal.'
      },
      {
        id: 'rq-2',
        question: 'What is the pre-dawn meal eaten before beginning the fast called?',
        options: ['Iftar', 'Suhoor (Sehri)', 'Walima', 'Tahajjud'],
        correctIndex: 1,
        explanation: 'The Prophet (ﷺ) said: "Take Suhoor, for indeed there is blessing in Suhoor." (Bukhari)'
      },
      {
        id: 'rq-3',
        question: 'What is the special night prayer performed in congregation during Ramadan?',
        options: ['Salat al-Istikhara', 'Salat al-Kusuf', 'Taraweeh', 'Salat al-Janazah'],
        correctIndex: 2,
        explanation: 'Taraweeh is the highly rewarded Sunnah prayer offered every night of Ramadan after Isha.'
      },
      {
        id: 'rq-4',
        question: 'What is the compulsory charity given to the poor before Eid al-Fitr prayer called?',
        options: ['Zakat al-Fitr (Fitrana)', 'Sadaqah Jariyah', 'Waqf', 'Kaffarah'],
        correctIndex: 0,
        explanation: 'Zakat al-Fitr purifies the fasting person from shortcomings and ensures the needy celebrate Eid.'
      }
    ]
  },
  {
    id: 'manners-quiz',
    slug: 'manners-quiz',
    title: 'Islamic Manners (Akhlaq) Quiz',
    description: 'Test your understanding of ethical conduct, respecting parents, and everyday Sunnahs.',
    icon: 'Heart',
    difficulty: 'Easy',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'mq-1',
        question: 'What is the complete Islamic greeting of peace?',
        options: ['Sabah al-Khair', 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh', 'Ahlan wa Sahlan', 'Shukran Jazeelan'],
        correctIndex: 1,
        explanation: 'The full greeting carries 30 rewards (Hasanat) and wishes peace, mercy, and blessings of Allah.'
      },
      {
        id: 'mq-2',
        question: 'With which hand did Prophet Muhammad (ﷺ) instruct us to eat and drink?',
        options: ['Left hand', 'Either hand', 'Right hand', 'Both hands together'],
        correctIndex: 2,
        explanation: 'The Prophet (ﷺ) said: "Eat with your right hand and drink with your right hand." (Muslim)'
      },
      {
        id: 'mq-3',
        question: 'What should a Muslim say when hearing good news or admiring something beautiful?',
        options: ['Inna Lillahi wa Inna Ilayhi Raji\'un', 'Masha\'Allah / Tabarak Allah', 'Astaghfirullah', 'Hasbunallah'],
        correctIndex: 1,
        explanation: 'Saying Masha\'Allah Tabarak Allah attributes all beauty to Allah and protects against the evil eye.'
      },
      {
        id: 'mq-4',
        question: 'Which family members are given the highest status of obedience and gentleness in Islam?',
        options: ['Siblings', 'Parents (especially the mother)', 'Cousins', 'Neighbors'],
        correctIndex: 1,
        explanation: 'When asked who deserves the best companionship, the Prophet (ﷺ) repeated "Your mother" three times, then "Your father."'
      }
    ]
  },
  {
    id: 'duas-quiz',
    slug: 'duas-quiz',
    title: 'Masnoon Duas Quiz',
    description: 'Recognize the daily supplications taught by the Prophet (ﷺ) for various occasions.',
    icon: 'Bookmark',
    difficulty: 'Medium',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'dq-1',
        question: 'What do we say before beginning to eat food?',
        options: ['Alhamdulillah', 'Bismillah', 'Astaghfirullah', 'SubhanAllah'],
        correctIndex: 1,
        explanation: 'We say "Bismillah" (In the Name of Allah), or "Bismillahi wa \'ala Barakatillah."'
      },
      {
        id: 'dq-2',
        question: 'What Dua do we recite when waking up from sleep?',
        options: [
          'Allahumma bismika amutu wa ahya',
          'Alhamdu lillahilladhi ahyana ba\'da ma amatana wa ilayhin-nushoor',
          'Rabbana atina fid-dunya hasanah',
          'Bismillahi tawakkaltu \'alallah'
        ],
        correctIndex: 1,
        explanation: 'Translation: "All praise is for Allah who gave us life after having caused us to die, and unto Him is the resurrection."'
      },
      {
        id: 'dq-3',
        question: 'What is the Dua for entering the home?',
        options: [
          'Bismillahi walajna wa bismillahi kharajna wa \'alallahi rabbina tawakkalna',
          'Allahumma inni as\'aluka min fadlik',
          'Subhanallahi wa bihamdihi',
          'Hasbiyallahu la ilaha illa Huwa'
        ],
        correctIndex: 0,
        explanation: 'Saying Bismillah and this Dua prevents Shaytan from entering or staying in the home.'
      },
      {
        id: 'dq-4',
        question: 'What should you say when someone sneezes and says "Alhamdulillah"?',
        options: ['YarhamukAllah', 'GhafarAllah', 'BarakAllahu Feek', 'JazakAllahu Khayran'],
        correctIndex: 0,
        explanation: 'The listener replies: "YarhamukAllah" (May Allah have mercy upon you).'
      }
    ]
  },
  {
    id: 'kids-islamic-quiz',
    slug: 'kids-islamic-quiz',
    title: 'Kids Islamic Fun Quiz',
    description: 'Delightful, easy questions designed specially for children learning basic Islamic concepts.',
    icon: 'Smile',
    difficulty: 'Easy',
    estimatedMinutes: 3,
    questions: [
      {
        id: 'kq-1',
        question: 'Who created the sun, moon, stars, and everything in the universe?',
        options: ['The Angels', 'Prophet Adam', 'Allah (Subhanahu wa Ta\'ala)', 'The Scientists'],
        correctIndex: 2,
        explanation: 'Allah is Al-Khaliq (The Creator) of everything in the heavens and the earth!'
      },
      {
        id: 'kq-2',
        question: 'How many pillars of Islam are there?',
        options: ['3', '5', '7', '10'],
        correctIndex: 1,
        explanation: 'The 5 Pillars are: Shahadah, Salah, Zakat, Sawm (Fasting), and Hajj!'
      },
      {
        id: 'kq-3',
        question: 'What is the name of the holy book given to Prophet Muhammad (ﷺ)?',
        options: ['Tawrat', 'Zabur', 'Injeel', 'Holy Quran'],
        correctIndex: 3,
        explanation: 'The Holy Quran is the final divine book revealed to Prophet Muhammad (ﷺ).'
      },
      {
        id: 'kq-4',
        question: 'Which prophet built the Ark (giant ship) to save believers from the great flood?',
        options: ['Prophet Ibrahim (AS)', 'Prophet Nuh (Noah) (AS)', 'Prophet Musa (Moses) (AS)', 'Prophet Isa (Jesus) (AS)'],
        correctIndex: 1,
        explanation: 'Prophet Nuh (AS) built the Ark by Allah\'s command.'
      },
      {
        id: 'kq-5',
        question: 'What do we say after finishing our meal or enjoying a blessing?',
        options: ['Alhamdulillah (Praise be to Allah)', 'Astaghfirullah', 'Inna Lillahi', 'Bismillah'],
        correctIndex: 0,
        explanation: 'Saying Alhamdulillah expresses gratitude to Allah for providing our delicious food and blessings!'
      }
    ]
  }
];
