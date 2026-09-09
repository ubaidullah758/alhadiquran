import { Course } from '../types';

export const COURSES_DATA: Course[] = [
  {
    id: 'noorani-qaida',
    slug: 'noorani-qaida',
    title: 'Noorani Qaida Course',
    subtitle: 'The essential foundation for Arabic letters and correct Quranic pronunciation',
    category: 'foundation',
    targetAudience: 'kids',
    level: 'Beginner',
    duration: '2 to 3 Months',
    lessonsCount: '24 Modules',
    popular: true,
    featuredOrder: 1,
    iconName: 'BookOpen',
    shortDescription: 'Master the Arabic alphabet, letter joints, vowels (Harkat), Tanween, and Sukoon with proper articulation (Makharij).',
    fullOverview: 'The Noorani Qaida course is the gold standard for beginners starting their Quran learning journey. Designed specifically for young learners and adults with zero prior knowledge of Arabic, this course builds phonetic mastery step-by-step.',
    whoIsThisFor: [
      'Children aged 4+ beginning their Quranic journey',
      'Adults who have never learned to read the Arabic script',
      'Reverts seeking authentic letter pronunciation from scratch',
      'Students struggling with compound Arabic letters and joint shapes'
    ],
    whatYouWillLearn: [
      'Individual Arabic alphabet recognition and phonetic articulation',
      'Compound letters (Murakkabat) and joining shapes',
      'Short vowels (Fathah, Kasrah, Dammah) and long vowels (Maddah)',
      'Tanween, Sukoon (Jazm), Tashdeed (Shaddah), and Madd rules',
      'Basic Quranic spelling exercises leading directly to reading Mushaf'
    ],
    learningOutcomes: [
      'Confidently recognize every Arabic letter in its beginning, middle, and isolated forms',
      'Accurately pronounce all 28 Arabic letters from their exact anatomical points (Makharij)',
      'Read words and short Quranic verses without pausing or hesitating',
      'Smooth transition into full Quran Nazra recitation'
    ],
    classFormat: {
      duration: '30 or 45 Minutes per class',
      schedule: '2, 3, or 5 days per week (Flexible timings)',
      mode: '1-on-1 Live Interactive Video/Audio',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Module 1',
        title: 'Individual Arabic Alphabet (Mufradat)',
        topics: ['Letters Alif to Yaa', 'Phonetic sounds & Makharij origins', 'Similar sounding letter distinctions (e.g. ح vs ه, ق vs ك)']
      },
      {
        module: 'Module 2',
        title: 'Compound Letters & Joining Rules (Murakkabat)',
        topics: ['Connecting letters at initial, medial, and final positions', 'Recognizing dots, stems, and tail modifications']
      },
      {
        module: 'Module 3',
        title: 'Harakat (Short Vowels) & Tanween',
        topics: ['Fatha (Zabar), Kasra (Zair), Damma (Paish)', 'Double vowels: Fathatain, Kasratain, Dammatain', 'Nunation sounds']
      },
      {
        module: 'Module 4',
        title: 'Sukoon, Shaddah, and Madd Rules',
        topics: ['Jazm application and stopping rules', 'Tashdeed doubling and holding', 'Madd Asli & Madd Far\'i introduction']
      },
      {
        module: 'Module 5',
        title: 'Practical Word Reading and Quranic Integration',
        topics: ['Blending multi-syllable words', 'Reading short Ayahs from Juz Amma', 'Readiness assessment for Quran Reading']
      }
    ],
    faqs: [
      {
        question: 'How long does it take for a child to complete Noorani Qaida?',
        answer: 'Most young students complete the Qaida comfortably within 2 to 3 months with 3 to 4 classes per week, depending on age and practice consistency.'
      },
      {
        question: 'Do you provide digital copies of the Noorani Qaida book?',
        answer: 'Yes! High-resolution interactive digital Qaida PDFs and interactive practice sheets are provided free to all enrolled students.'
      },
      {
        question: 'Can parents monitor their child\'s live class?',
        answer: 'Absolutely. Parents are warmly encouraged to observe classes, and regular weekly progress updates are shared by the teacher.'
      }
    ]
  },
  {
    id: 'quran-reading',
    slug: 'quran-reading',
    title: 'Quran Reading (Nazra)',
    subtitle: 'Fluent, continuous, and beautiful recitation directly from the Holy Quran',
    category: 'reading',
    targetAudience: 'all',
    level: 'Intermediate',
    duration: '4 to 6 Months',
    lessonsCount: '30 Juz Track',
    popular: true,
    featuredOrder: 2,
    iconName: 'BookMarked',
    shortDescription: 'Develop continuous fluency and natural rhythm while reciting verses from Juz Amma through the entire Holy Quran.',
    fullOverview: 'The Quran Reading (Nazra) course is designed for students who know the Arabic letters and are ready to read the actual Mushaf with fluid pronunciation, correct stops (Waqf), and steady cadence under 1-on-1 guidance of a certified tutor.',
    whoIsThisFor: [
      'Graduates of Noorani Qaida or basic Arabic reading',
      'Adults who wish to refresh and correct their Quran recitation fluency',
      'Children progressing from basic words to complete Surahs',
      'Anyone who struggles with stumbling or reading too slowly'
    ],
    whatYouWillLearn: [
      'Fluent recitation of Surahs from Juz 30 (Juz Amma) to Juz 1',
      'Practical implementation of pausing signs (Rumooz al-Awqaf)',
      'Continuous sentence rhythm and breath management',
      'Spiritual etiquette (Adab) of holding and reciting the Holy Quran'
    ],
    learningOutcomes: [
      'Read any Surah of the Holy Quran fluently and independently',
      'Master appropriate pauses and stopping rules without losing meaning',
      'Recite with clear Arabic accent and melodious tone',
      'Gain lifelong confidence in daily Quran recitation'
    ],
    classFormat: {
      duration: '30 or 45 Minutes per class',
      schedule: '3 to 5 days per week',
      mode: '1-on-1 Live Interactive Screen Sharing & Audio',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Level 1',
        title: 'Juz Amma Fluency (Surah An-Nas to Surah An-Naba)',
        topics: ['Daily short Surahs reading', 'Pacing and tone control', 'Fixing common pronunciation traps']
      },
      {
        module: 'Level 2',
        title: 'Intermediate Juz (Juz Tabarak & Juz Qadd Sami\'a)',
        topics: ['Longer verses handling', 'Understanding stopping signs (م, ط, ج, ز, ص, لا)', 'Smooth verse transitions']
      },
      {
        module: 'Level 3',
        title: 'Full Quran Reading from Surah Al-Baqarah',
        topics: ['Daily recitation quotas', 'Teacher listening & real-time correction', 'Targeted review of challenging passages']
      }
    ],
    faqs: [
      {
        question: 'Which Quran script (Mushaf) do you use during classes?',
        answer: 'We support both the Indo-Pak (13/15/16 line) script and the Madinah (Uthmani) script according to your family\'s regional preference.'
      },
      {
        question: 'Will the teacher teach Tajweed during the Nazra course?',
        answer: 'Yes! Fundamental Tajweed rules like Ghunnah, Ikhfa, and Qalqalah are applied practically throughout every reading session.'
      }
    ]
  },
  {
    id: 'tajweed',
    slug: 'tajweed',
    title: 'Tajweed-ul-Quran Course',
    subtitle: 'Master the rules of Quranic phonetics, articulation points, and beautiful recitation',
    category: 'tajweed',
    targetAudience: 'all',
    level: 'Intermediate',
    duration: '3 to 5 Months',
    lessonsCount: '20 In-Depth Rules',
    popular: true,
    featuredOrder: 3,
    iconName: 'Sparkles',
    shortDescription: 'Learn theoretical rules and practical application of Noon Sakinah, Meem Sakinah, Mudood, and Sifaat.',
    fullOverview: 'Reciting the Quran with Tajweed is a sacred duty that preserves the divine meaning and honors the recitation manner revealed to Prophet Muhammad (ﷺ). This course teaches both the theoretical principles and rigorous acoustic practice.',
    whoIsThisFor: [
      'Reciters who want to eliminate hidden mistakes (Lahn Khafi) and major mistakes (Lahn Jali)',
      'Sisters and brothers striving for melodious, authentic Tarteel recitation',
      'Prospective teachers seeking comprehensive Tajweed certification',
      'Adults wanting deep understanding of Quranic phonetics'
    ],
    whatYouWillLearn: [
      'Detailed study of Makharij (the 17 articulation points of the throat, tongue, lips, and cavity)',
      'Rules of Noon Sakinah and Tanween (Izhar, Idgham, Iqlab, Ikhfa)',
      'Rules of Meem Sakinah (Ikhfa Shafawi, Idgham Shafawi, Izhar Shafawi)',
      'Characteristics of letters (Sifaat Lazimah & Aaridah, Hams, Jahr, Qalqalah, Isti\'la)',
      'Rules of Ra and Laam (Tafkheem and Tarqeeq), and all types of Madd (Elongations)'
    ],
    learningOutcomes: [
      'Apply all Tajweed rules effortlessly in spontaneous recitation',
      'Distinguish heavy (Mufakhkham) and light (Muraqqaq) letters with clinical precision',
      'Attain a melodious, disciplined Tarteel cadence',
      'Receive corrective feedback from certified scholars with authentic Ijazah credentials'
    ],
    classFormat: {
      duration: '30 or 45 Minutes per class',
      schedule: '2 to 4 days per week',
      mode: '1-on-1 Dedicated Tajweed Mentorship',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Unit 1',
        title: 'Makharij al-Huroof (Points of Articulation)',
        topics: ['Al-Jawf (Oral Cavity)', 'Al-Halq (Throat divisions)', 'Al-Lisan (Tongue 10 sub-points)', 'Ash-Shafatayn & Al-Khayshoom']
      },
      {
        module: 'Unit 2',
        title: 'Ahkam Noon Sakinah & Tanween',
        topics: ['Izhar Halqi with throat letters', 'Idgham with/without Ghunnah (Yarmaloon)', 'Iqlab into hidden Meem', 'Ikhfa Haqiqi with 15 letters']
      },
      {
        module: 'Unit 3',
        title: 'Ahkam Meem Sakinah & Rules of Laam/Raa',
        topics: ['Meem rules', 'Laam of Allah (Jalalah)', 'Conditions for heavy and light Raa']
      },
      {
        module: 'Unit 4',
        title: 'Ahkam al-Mudood (Elongations)',
        topics: ['Madd Asli & Tabee\'i', 'Madd Muttasil, Munfasil, Lazim, Aaridh li-Sukoon, and Leen']
      },
      {
        module: 'Unit 5',
        title: 'Sifaat al-Huroof & Waqf/Ibtida',
        topics: ['Opposing attributes (Sifaat Mutadaddah)', 'Non-opposing attributes (Qalqalah, Safeer, Tafash-shi, Istitalah)', 'The Art of Stopping & Starting']
      }
    ],
    faqs: [
      {
        question: 'Do I need to understand Arabic grammar to study Tajweed?',
        answer: 'No. Tajweed is the science of sound articulation and pronunciation rules, not sentence grammar. Anyone who can read Arabic letters can master Tajweed.'
      },
      {
        question: 'Can sisters study with qualified female Tajweed teachers?',
        answer: 'Yes! We have certified female scholars and Tajweed experts dedicated exclusively to teaching sisters and young children.'
      }
    ]
  },
  {
    id: 'hifz-ul-quran',
    slug: 'hifz-ul-quran',
    title: 'Hifz-ul-Quran (Memorization)',
    subtitle: 'Systematic, structured Quran memorization with daily revision and retention strategies',
    category: 'memorization',
    targetAudience: 'all',
    level: 'Advanced',
    duration: '1 to 3 Years (Custom Pace)',
    lessonsCount: 'Full or Selected Surahs',
    popular: true,
    featuredOrder: 4,
    iconName: 'Award',
    shortDescription: 'A structured 3-tier memorization methodology (Sabaq, Sabqi, Manzil) with daily tracking and qualified Hafiz tutors.',
    fullOverview: 'Memorizing the words of Allah is one of the highest honors a Muslim can achieve. Our online Hifz program provides the disciplined daily structure, memory retention techniques, and close individual supervision necessary to commit the Quran to heart without burnout.',
    whoIsThisFor: [
      'Students striving to become a complete Hafiz/Hafiza of the Holy Quran',
      'Working professionals wanting to memorize selected Surahs (Yaseen, Mulk, Kahf, Waqiah, Rahman)',
      'Hafiz graduates who need a structured daily Manzil revision program to strengthen retention',
      'Children and teens with strong reading fluency ready for memorization'
    ],
    whatYouWillLearn: [
      'Structured 3-part daily Hifz formula: New Lesson (Sabaq), Recent Revision (Sabqi), and Past Revision (Manzil)',
      'Techniques for rapid memorization and solid visual memory mapping',
      'Identification of Mutashabihat (similar verses across the Quran)',
      'Breath control and continuous recitation during long prayer Taraweeh'
    ],
    learningOutcomes: [
      'Flawless memorization of selected chapters or the complete 30 Juz',
      'Permanent retention through systematic daily revision cycles',
      'Confidence to lead Salah or recite long portions by heart',
      'Lifelong habit of daily Quran engagement'
    ],
    classFormat: {
      duration: '45 to 60 Minutes per class',
      schedule: '4 to 6 days per week (Intensive or Standard)',
      mode: '1-on-1 Dedicated Hafiz Mentor',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Stage 1',
        title: 'Foundation & Juz Amma (Juz 30)',
        topics: ['Assessment of Tajweed precision', 'Memorizing from Surah An-Nas upward', 'Building the daily memorization routine']
      },
      {
        module: 'Stage 2',
        title: 'Juz Tabarak & Selected Key Surahs',
        topics: ['Surah Al-Mulk, Al-Qalam, Al-Kahf', 'Strengthening Sabqi (the recent 5 juz)', 'Tracking retention scores']
      },
      {
        module: 'Stage 3',
        title: 'Long Surahs & Full Quran Hifz Track',
        topics: ['Surah Al-Baqarah to An-Nisa', 'Mutashabihat resolution', 'Quarterly comprehensive Manzil exams']
      }
    ],
    faqs: [
      {
        question: 'Can an adult with a busy job memorize the Quran online?',
        answer: 'Yes! We offer flexible adult Hifz tracks where you can memorize at your own pace (e.g. 5-10 lines per day or weekend tracks).'
      },
      {
        question: 'How do you ensure the student doesn\'t forget previously memorized Surahs?',
        answer: 'Our curriculum strictly mandates Manzil (review of older memorized Juz) before any new lesson (Sabaq) is heard.'
      }
    ]
  },
  {
    id: 'islamic-studies',
    slug: 'islamic-studies',
    title: 'Islamic Studies Course',
    subtitle: 'Comprehensive understanding of Aqeedah, Fiqh, Seerah, Hadith, and Islamic manners',
    category: 'islamic-studies',
    targetAudience: 'all',
    level: 'All Levels',
    duration: '3 to 6 Months',
    lessonsCount: '18 Modules',
    popular: true,
    featuredOrder: 5,
    iconName: 'GraduationCap',
    shortDescription: 'Build strong Islamic identity with fundamental teachings on belief, prayer, Prophet stories, Halal/Haram, and character.',
    fullOverview: 'Designed for children growing up in Western and global environments, as well as adults seeking authentic grounding in orthodox Islamic knowledge. This course covers core tenets of faith, daily rulings, moral character (Akhlaq), and inspiring historical biographies.',
    whoIsThisFor: [
      'Muslim children and teenagers in the UK, USA, Canada, Australia, Europe & Gulf',
      'Parents wanting their children to build strong Muslim character and values',
      'New Muslims wanting an easy, structured overview of core Islamic practices',
      'Adults desiring to fill knowledge gaps in daily Fiqh, Seerah, and Duas'
    ],
    whatYouWillLearn: [
      'Six Articles of Faith (Iman in Allah, Angels, Books, Messengers, Day of Judgement, Qadr)',
      'Five Pillars of Islam with practical Salah (Prayer) & Wudu step-by-step',
      'Seerah of Prophet Muhammad (ﷺ) and inspiring lives of the Sahabah',
      'Stories of the 25 Prophets mentioned in the Holy Quran',
      'Daily Masnoon Duas, Azkar, and Islamic manners (respect to parents, honesty, kindness)'
    ],
    learningOutcomes: [
      'Understand and articulate the fundamentals of Islamic Aqeedah with conviction',
      'Perform Wudu, Salah, and daily supplications independently and correctly',
      'Develop love for the Prophet (ﷺ) through deep understanding of his character',
      'Apply Islamic moral ethics in school, work, and family life'
    ],
    classFormat: {
      duration: '30 or 45 Minutes per class',
      schedule: '2 to 3 days per week',
      mode: '1-on-1 Interactive Multimedia Class',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Module 1',
        title: 'Tawheed & Aqeedah (Islamic Creed)',
        topics: ['Oneness of Allah (Tawheed ar-Rububiyyah, Uluhiyyah, Asma wa Sifaat)', 'Angels & Books of Allah', 'Day of Resurrection & Divine Decree']
      },
      {
        module: 'Module 2',
        title: 'Fiqh of Purification & Salah',
        topics: ['Step-by-step Wudu & Ghusl', '5 Daily Prayers: Conditions, Arkan, Wajibat', 'Sunnah & Nafl prayers, Adhan & Iqamah']
      },
      {
        module: 'Module 3',
        title: 'Seerah an-Nabawiyyah (Life of the Prophet)',
        topics: ['Birth & early life in Makkah', 'The Revelation & early trials', 'Hijrah to Madinah & the Golden Islamic Society']
      },
      {
        module: 'Module 4',
        title: 'Akhlaq & Daily Islamic Manners',
        topics: ['Rights of parents, neighbors, and teachers', 'Truthfulness, modesty (Haya), controlling anger', 'Halal vs Haram food and earnings']
      }
    ],
    faqs: [
      {
        question: 'Are interactive slides and worksheets provided for children?',
        answer: 'Yes! We use engaging visual slides, illustrated storybooks, and downloadable PDF activity sheets.'
      }
    ]
  },
  {
    id: 'arabic-language',
    slug: 'arabic-language',
    title: 'Quranic Arabic Language',
    subtitle: 'Learn Arabic grammar, vocabulary, and sentence structures to understand the Quran directly',
    category: 'specialized',
    targetAudience: 'adults',
    level: 'All Levels',
    duration: '4 to 8 Months',
    lessonsCount: '24 Modules',
    popular: true,
    featuredOrder: 6,
    iconName: 'Languages',
    shortDescription: 'Understand 80%+ of Quranic words through fundamental Nahw (grammar), Sarf (morphology), and high-frequency root words.',
    fullOverview: 'Experience the immense spiritual joy of understanding the Holy Quran during Salah and recitation without relying on English translations. This course combines practical Quranic vocabulary with essential Arabic grammar rules.',
    whoIsThisFor: [
      'Students who can read Quran and want to understand its direct meaning',
      'Adults and university students seeking structured classical Arabic learning',
      'Anyone preparing to understand Quranic recitations during Taraweeh',
      'Teachers and Islamic studies enthusiasts'
    ],
    whatYouWillLearn: [
      'High-frequency Quranic vocabulary (words that occur 100+ times in the Quran)',
      'Basic Arabic grammar rules (Nahw): Ism, Fi\'l, Harf, Nominal and Verbal sentences',
      'Arabic word morphology (Sarf): 3-letter root system and verb conjugations (Past, Present, Imperative)',
      'Direct translation of Surah Al-Fatihah and Juz Amma with word-for-word grammatical breakdown'
    ],
    learningOutcomes: [
      'Recognize and understand the meaning of the most common words in the Holy Quran',
      'Analyze simple Arabic sentences and identify subject, verb, and object',
      'Deepen Khushoo\' (focus) in daily Salah by comprehending recited verses',
      'Read classical Tafseer excerpts with increased ease'
    ],
    classFormat: {
      duration: '45 Minutes per class',
      schedule: '2 to 3 days per week',
      mode: '1-on-1 Focused Grammar & Vocabulary Sessions',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Level 1',
        title: 'Vocabulary & Word Parts',
        topics: ['Nouns, Verbs, Particles (Ism, Fi\'l, Harf)', 'Pronouns (Damair) & Demonstratives (Ism Isharah)', 'The Top 100 Quranic Nouns & Prepositions']
      },
      {
        module: 'Level 2',
        title: 'Basic Sentence Structure (Nahw)',
        topics: ['Jumla Ismiyyah (Subject & Predicate)', 'Jumla Fi\'liyyah (Verb, Doer, Object)', 'I\'rab (Nominative, Accusative, Genitive states)']
      },
      {
        module: 'Level 3',
        title: 'Verb Conjugation & Root System (Sarf)',
        topics: ['Past tense (Madi) patterns', 'Present & Future tense (Mudari\') patterns', 'Command forms (Amr) and Root word families']
      }
    ],
    faqs: [
      {
        question: 'Will this course help me understand spoken conversational Arabic?',
        answer: 'This course focuses primarily on Classical Quranic & Modern Standard Arabic (Fusha) to maximize your comprehension of the Quran, Hadith, and Islamic texts.'
      }
    ]
  },
  {
    id: 'quran-for-kids',
    slug: 'quran-for-kids',
    title: 'Quran Classes for Kids',
    subtitle: 'Engaging, fun, and child-friendly 1-on-1 Quran lessons tailored for young attention spans',
    category: 'foundation',
    targetAudience: 'kids',
    level: 'Beginner',
    duration: 'Flexible / Ongoing',
    lessonsCount: 'Custom milestones',
    popular: false,
    iconName: 'Smile',
    shortDescription: 'Interactive, playful learning with patient certified tutors using gamified reward charts, colorful slides, and short stories.',
    fullOverview: 'We understand that children require patience, positive reinforcement, and specialized pedagogical methods. Our tutors make every class engaging with interactive games, verbal praise, visual badges, and gentle pacing.',
    whoIsThisFor: [
      'Children aged 4 to 15 years old',
      'Beginners needing gentle encouragement and cheerful motivation',
      'Kids who get distracted in traditional classroom madrasahs',
      'Parents seeking safe, high-quality, home-based online tuition'
    ],
    whatYouWillLearn: [
      'Interactive Arabic alphabet recognition with phonetic rhymes',
      'Step-by-step Noorani Qaida and Quran reading mastery',
      'Memorization of daily Duas and short Surahs (Surah Al-Kawthar to Surah An-Nas)',
      'Basic Islamic manners, hygiene, and stories of Prophet Muhammad (ﷺ)'
    ],
    learningOutcomes: [
      'Develop a genuine love and excitement for daily Quran lessons',
      'Read Arabic words accurately with correct pronunciation',
      'Memorize essential daily supplications and perform Wudu & Salah',
      'Receive quarterly digital certificates and milestone badges'
    ],
    classFormat: {
      duration: '30 Minutes per class (Optimal for attention spans)',
      schedule: '3 to 5 days per week',
      mode: '1-on-1 Live Kid-Centric Interactive Classroom',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu']
    },
    syllabus: [
      {
        module: 'Starter Phase',
        title: 'Letters, Sounds & Joyful Phonics',
        topics: ['Visual alphabet cards', 'Phonetic songs & letter games', 'Praise & star badges system']
      },
      {
        module: 'Reading Phase',
        title: 'Joining Letters & First Surahs',
        topics: ['Word construction', 'Reciting Surah Al-Fatihah, Ikhlas, Falaq, Nas', 'Story time: Prophet stories']
      },
      {
        module: 'Practical Phase',
        title: 'Prayer, Manners & Daily Duas',
        topics: ['Interactive Salah steps', 'Duas for eating, sleeping, waking up', 'Respecting parents & elders']
      }
    ],
    faqs: [
      {
        question: 'What if my child is shy or restless during the first class?',
        answer: 'Our teachers are specially trained to handle shy and energetic children with warm welcoming games and zero pressure.'
      }
    ]
  },
  {
    id: 'quran-for-adults',
    slug: 'quran-for-adults',
    title: 'Quran Classes for Adults',
    subtitle: 'Flexible, dignified, and customized Quran education for busy professionals and mature students',
    category: 'reading',
    targetAudience: 'adults',
    level: 'All Levels',
    duration: 'Custom Schedule',
    lessonsCount: 'Personalized Plan',
    popular: false,
    iconName: 'UserCheck',
    shortDescription: 'Tailored 1-on-1 classes designed around your work schedule with patient scholarly tutors in a supportive, private environment.',
    fullOverview: 'It is never too late to start or perfect your Quran recitation. Our adult curriculum respects your time and dignity, pairing you with mature, certified scholars who customize every lesson to your exact background and availability.',
    whoIsThisFor: [
      'Adults and working professionals with busy weekday routines',
      'Reverts seeking private, non-judgmental foundational tuition',
      'Adults who can read but want to correct longstanding pronunciation habits',
      'Parents wanting to set an inspiring example for their children'
    ],
    whatYouWillLearn: [
      'Accelerated Arabic alphabet & pronunciation correction for adult learners',
      'Direct Mushaf recitation with practical Tajweed rules',
      'Understanding the spiritual meanings of recited verses',
      'Self-paced Surah memorization for daily prayers'
    ],
    learningOutcomes: [
      'Overcome any hesitation or embarrassment in Quran recitation',
      'Attain clean, fluent, and dignified Tarteel recitation',
      'Achieve personal Quranic goals with scheduling flexibility',
      'Revitalize personal spiritual connection with the Book of Allah'
    ],
    classFormat: {
      duration: '30, 45, or 60 Minutes per class',
      schedule: 'Early morning, evening, or weekend slots (Global timezones)',
      mode: '1-on-1 Private Mentorship',
      teacherRatio: '1 Teacher to 1 Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Diagnostic Phase',
        title: 'Individual Assessment & Custom Blueprint',
        topics: ['Evaluating baseline pronunciation', 'Identifying specific Tajweed blind spots', 'Setting achievable monthly milestones']
      },
      {
        module: 'Core Phase',
        title: 'Precision Recitation & Rule Integration',
        topics: ['Correcting articulation points (Makharij)', 'Practical application on selected Surahs', 'Recitation confidence building']
      }
    ],
    faqs: [
      {
        question: 'Can I reschedule classes if I have an unexpected work meeting?',
        answer: 'Yes. With prior notice, our teachers accommodate schedule adjustments easily.'
      }
    ]
  },
  {
    id: 'quran-for-sisters',
    slug: 'quran-for-sisters',
    title: 'Quran Classes for Sisters',
    subtitle: '100% private, comfortable 1-on-1 Quran classes exclusively with certified female scholars',
    category: 'specialized',
    targetAudience: 'sisters',
    level: 'All Levels',
    duration: 'Custom Schedule',
    lessonsCount: 'Tailored Modules',
    popular: false,
    iconName: 'HeartHandshake',
    shortDescription: 'Learn in complete privacy with qualified female scholars (Alimat & Hafizat) specializing in Tajweed, Hifz, and Islamic studies.',
    fullOverview: 'We provide sisters with a comfortable, sacred, and fully private virtual learning environment. All lessons are conducted 1-on-1 by certified female scholars who are passionate about empowering women through the Quran.',
    whoIsThisFor: [
      'Sisters and young girls desiring 100% female-only instruction',
      'Mothers who want flexible class hours that fit around family routines',
      'Sisters seeking Ijazah or advanced Tajweed mastery',
      'Female reverts looking for a caring, supportive sisterhood community'
    ],
    whatYouWillLearn: [
      'Foundational Qaida, Nazra, Advanced Tajweed, or Hifz with female scholars',
      'Daily Islamic rulings, Fiqh of purification, prayer, and family ethics for women',
      'Beautiful, melodious Tarteel recitation in a safe, non-intimidating setting',
      'Spiritual reflections and Quranic commentary (Tadabbur)'
    ],
    learningOutcomes: [
      'Learn comfortably in full privacy with experienced female scholars',
      'Attain mastery in Tajweed rules and continuous recitation',
      'Gain clarity on everyday Islamic questions and sisters\' Fiqh',
      'Establish a consistent, joyful daily Quran routine'
    ],
    classFormat: {
      duration: '30, 45, or 60 Minutes per class',
      schedule: 'Flexible weekday or weekend time slots',
      mode: '1-on-1 Private Online Class with Female Scholars',
      teacherRatio: '1 Female Teacher to 1 Sister Student',
      languages: ['English', 'Urdu', 'Arabic']
    },
    syllabus: [
      {
        module: 'Track Options',
        title: 'Customizable Sister Tracks',
        topics: [
          'Track A: Noorani Qaida & Basic Reading for Sisters',
          'Track B: Advanced Tajweed & Melodious Recitation',
          'Track C: Hifz-ul-Quran with female Hafiza mentors',
          'Track D: Women\'s Fiqh, Islamic Studies & Daily Duas'
        ]
      }
    ],
    faqs: [
      {
        question: 'Are all teachers on this course guaranteed to be female scholars?',
        answer: 'Yes, 100%. All classes in this track are strictly assigned to qualified female teachers (Alimat and Hafizat).'
      }
    ]
  }
];
