export interface FlipCardItem {
  id: string;
  frontTitle: string;
  frontSubtitle?: string;
  frontArabic?: string;
  frontBadge: string;
  backTitle: string;
  backArabic: string;
  backTransliteration: string;
  backMeaning: string;
  backFact?: string;
  iconSymbol?: string;
}

export const FLIP_CARD_DECKS: Record<string, { title: string; desc: string; cards: FlipCardItem[] }> = {
  // 1. SALAH STEPS (Interactive 3D Flip Cards)
  'salah-steps': {
    title: 'Salah Steps & Postures',
    desc: 'Step-by-step sacred physical postures, recitations, and meanings of the 5 daily prayers.',
    cards: [
      {
        id: 'salah-takbeer',
        frontTitle: 'Takbeer Tahreemah',
        frontSubtitle: 'Sacred Entry into Prayer',
        frontArabic: 'اللّٰهُ أَكْبَرُ',
        frontBadge: 'Step 1 • Starting Prayer',
        iconSymbol: '🤲',
        backTitle: 'Allahu Akbar (Allah is the Greatest)',
        backArabic: 'اللّٰهُ أَكْبَرُ',
        backTransliteration: 'Allahu Akbar',
        backMeaning: 'Raise both hands to ears/shoulders and declare that Allah is greater than anything in this world.',
        backFact: 'This Takbeer enters you into sacred prayer (Tahreemah), leaving worldly distractions behind.'
      },
      {
        id: 'salah-qiyam',
        frontTitle: 'Qiyam & Surah Al-Fatihah',
        frontSubtitle: 'Standing Before Allah',
        frontArabic: 'قِيَام',
        frontBadge: 'Step 2 • Standing Posture',
        iconSymbol: '📖',
        backTitle: 'Recitation of Umm al-Kitab',
        backArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ • الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ',
        backTransliteration: 'Alhamdu lillahi Rabbil \'Alameen',
        backMeaning: 'Stand with right hand placed over left upon the chest, reciting the Opening Surah with humility.',
        backFact: 'The Prophet ﷺ said: "There is no prayer for the one who does not recite the Opening of the Book (Al-Fatihah)."'
      },
      {
        id: 'salah-ruku',
        frontTitle: 'Ruku (Bowing Down)',
        frontSubtitle: 'Humility to the Almighty',
        frontArabic: 'رُكُوْع',
        frontBadge: 'Step 3 • Sacred Bowing',
        iconSymbol: '🙇',
        backTitle: 'Bowing with a Straight Back',
        backArabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ',
        backTransliteration: 'Subhana Rabbiyal \'Azeem (3 times)',
        backMeaning: 'Glory be to my Lord, the Most Magnificent. Keep back level and place hands securely on knees.',
        backFact: 'Ruku teaches us complete submission and respect before the Majesty and Greatness of our Creator.'
      },
      {
        id: 'salah-qaumah',
        frontTitle: 'Qaumah (Standing Upright)',
        frontSubtitle: 'Praising the All-Hearing',
        frontArabic: 'قَوْمَة',
        frontBadge: 'Step 4 • Rising from Bowing',
        iconSymbol: '🧍',
        backTitle: 'Allah Hears Those Who Praise Him',
        backArabic: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ • رَبَّنَا وَلَكَ الْحَمْدُ',
        backTransliteration: 'Sami\' Allāhu liman hamidah • Rabbana wa lakal hamd',
        backMeaning: 'Allah hears those who praise Him. Our Lord, and to You belongs all praise, abundant and blessed.',
        backFact: 'Stand completely upright and steady before lowering yourself into prostration.'
      },
      {
        id: 'salah-sujood',
        frontTitle: 'Sujood (Prostration)',
        frontSubtitle: 'Nearest to Your Lord',
        frontArabic: 'سُجُوْد',
        frontBadge: 'Step 5 • Nearest to Allah',
        iconSymbol: '🕌',
        backTitle: 'Prostrating on Seven Limbs',
        backArabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
        backTransliteration: 'Subhana Rabbiyal A\'la (3 times)',
        backMeaning: 'Glory be to my Lord, the Most High. Forehead, nose, two palms, two knees, and toes touching ground.',
        backFact: 'The Prophet ﷺ said: "The closest a servant comes to his Lord is while he is in prostration (Sujood)."'
      },
      {
        id: 'salah-jalsah',
        frontTitle: 'Jalsah (Sitting Pause)',
        frontSubtitle: 'Between the Two Sujoods',
        frontArabic: 'جَلْسَة',
        frontBadge: 'Step 6 • Sitting Calmly',
        iconSymbol: '🧘',
        backTitle: 'Supplication for Forgiveness',
        backArabic: 'رَبِّ اغْفِرْ لِي ، رَبِّ اغْفِرْ لِي',
        backTransliteration: 'Rabbigh-fir lee, Rabbigh-fir lee',
        backMeaning: 'O my Lord, forgive me! O my Lord, have mercy upon me, guide me, and grant me well-being.',
        backFact: 'Pause with tranquility between the two prostrations without rushing.'
      },
      {
        id: 'salah-tashahhud',
        frontTitle: 'Tashahhud & Attahiyyat',
        frontSubtitle: 'Sacred Greeting of Ascension',
        frontArabic: 'تَشَهُّد',
        frontBadge: 'Step 7 • Sitting of Faith',
        iconSymbol: '☝️',
        backTitle: 'Greetings and Shahadah',
        backArabic: 'التَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ • أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ',
        backTransliteration: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat...',
        backMeaning: 'All compliments, prayers, and pure things are for Allah. Peace be upon the Prophet and Allah\'s righteous servants.',
        backFact: 'Raise the index finger during the testimony of Oneness (Shahadah) to signify Tawhid.'
      },
      {
        id: 'salah-tasleem',
        frontTitle: 'Tasleem (Concluding Salam)',
        frontSubtitle: 'Spreading Peace to All',
        frontArabic: 'تَسْلِيْم',
        frontBadge: 'Step 8 • Completion',
        iconSymbol: '🕊️',
        backTitle: 'Peace & Mercy to Right and Left',
        backArabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ',
        backTransliteration: 'Assalamu \'alaikum wa rahmatullah',
        backMeaning: 'May the Peace and Mercy of Allah be upon you. Turn head to the right shoulder, then to the left shoulder.',
        backFact: 'You greet the noble recording angels (Kiraman Katibin) on your right and left as prayer concludes.'
      }
    ]
  },

  // 2. WUDU STEPS (Interactive 3D Flip Cards)
  'wudu-steps': {
    title: 'Wudu Steps (Purification)',
    desc: 'The beautiful Sunnah order of ritual ablution before every prayer.',
    cards: [
      {
        id: 'wudu-niyyah',
        frontTitle: 'Niyyah & Bismillah',
        frontSubtitle: 'Intention in the Heart',
        frontArabic: 'بِسْمِ اللّٰهِ',
        frontBadge: 'Step 1 • Spiritual Start',
        iconSymbol: '💧',
        backTitle: 'In the Name of Allah',
        backArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
        backTransliteration: 'Bismillahir-Rahmanir-Raheem',
        backMeaning: 'Begin every good deed and sacred purification by seeking Allah\'s name and blessings.',
        backFact: 'Cleanliness is half of faith (At-tahooru shatrul-iman) and brings light to the face on the Day of Judgment.'
      },
      {
        id: 'wudu-hands',
        frontTitle: 'Washing Hands 3 Times',
        frontSubtitle: 'Up to the Wrists',
        frontArabic: 'غَسْلُ الْيَدَيْنِ',
        frontBadge: 'Step 2 • Hands & Fingers',
        iconSymbol: '👐',
        backTitle: 'Wash Hands & Interlace Fingers',
        backArabic: 'غَسْلُ الْيَدَيْنِ إِلَى الرُّسْغَيْنِ ثَلَاثًا',
        backTransliteration: 'Ghaslul-yadayni thalathan',
        backMeaning: 'Wash both hands thoroughly up to the wrists 3 times, passing fingers through each other (Takhlil).',
        backFact: 'Water washes away minor mistakes made by the hands as the droplets fall.'
      },
      {
        id: 'wudu-mouth',
        frontTitle: 'Rinsing the Mouth 3x',
        frontSubtitle: 'Madmadah with Right Hand',
        frontArabic: 'الْمَضْمَضَة',
        frontBadge: 'Step 3 • Oral Cleansing',
        iconSymbol: '👄',
        backTitle: 'Madmadah (Rinsing Mouth)',
        backArabic: 'الْمَضْمَضَةُ ثَلَاثَ مَرَّاتٍ',
        backTransliteration: 'Al-Madmadah',
        backMeaning: 'Take water with your right hand into mouth, swirl it around to cleanse teeth and palate, then spit out 3 times.',
        backFact: 'Using a Siwak (natural tooth-stick) before or during Wudu is a highly beloved Sunnah of the Prophet ﷺ.'
      },
      {
        id: 'wudu-nose',
        frontTitle: 'Cleansing the Nose 3x',
        frontSubtitle: 'Istinshaq & Istinthar',
        frontArabic: 'الِاسْتِنْشَاق',
        frontBadge: 'Step 4 • Nasal Cleansing',
        iconSymbol: '👃',
        backTitle: 'Sniffing Water & Clearing',
        backArabic: 'الِاسْتِنْشَاقُ وَالِاسْتِنْثَار',
        backTransliteration: 'Al-Istinshaq wal-Istinthar',
        backMeaning: 'Sniff a small amount of clean water gently into nostrils with right hand, then blow it out using left hand 3 times.',
        backFact: 'This keeps nasal passages clean, fresh, and protects against breathing discomfort.'
      },
      {
        id: 'wudu-face',
        frontTitle: 'Washing the Entire Face 3x',
        frontSubtitle: 'Hairline to Chin, Ear to Ear',
        frontArabic: 'غَسْلُ الْوَجْهِ',
        frontBadge: 'Step 5 • Complete Face',
        iconSymbol: '✨',
        backTitle: 'Face Glowing with Noor',
        backArabic: 'غَسْلُ الْوَجْهِ مِنَ الْجَبِيْنِ إِلَى الذَّقَنِ',
        backTransliteration: 'Ghaslul-wajhi thalathan',
        backMeaning: 'Wash entire face 3 times from forehead hairline to beneath chin, and from right earlobe to left earlobe.',
        backFact: 'On the Day of Resurrection, believers will have radiant, shining faces from the traces of Wudu.'
      },
      {
        id: 'wudu-arms',
        frontTitle: 'Washing Arms to Elbows 3x',
        frontSubtitle: 'Right Arm First, Then Left',
        frontArabic: 'غَسْلُ الْيَدَيْنِ إِلَى الْمِرْفَقَيْنِ',
        frontBadge: 'Step 6 • Forearms & Elbows',
        iconSymbol: '💪',
        backTitle: 'Right Forearm Then Left',
        backArabic: 'غَسْلُ الذِّرَاعَيْنِ مَعَ الْمِرْفَقَيْنِ',
        backTransliteration: 'Ghaslu dhi-ra\'ayni ma\'al-mirfaqayn',
        backMeaning: 'Wash right arm from fingertips all the way including the elbow 3 times, then repeat the same for left arm.',
        backFact: 'Ensure water touches the entire surface of the elbow and skin without leaving any dry spots.'
      },
      {
        id: 'wudu-masah',
        frontTitle: 'Masah (Wiping Head & Ears)',
        frontSubtitle: 'Performed Once with Moist Hands',
        frontArabic: 'مَسْحُ الرَّأْسِ وَالْأُذُنَيْنِ',
        frontBadge: 'Step 7 • Gentle Wiping',
        iconSymbol: '💆',
        backTitle: 'Wipe Head from Front to Back',
        backArabic: 'مَسْحُ الرَّأْسِ مَرَّةً وَاحِدَةً',
        backTransliteration: 'Mas-hur-ra\'si wal-udhunayn',
        backMeaning: 'Moisten hands, wipe back over head from hairline to nape of neck, bring back forward, and wipe ears with index fingers & thumbs.',
        backFact: 'Masah is done only once with leftover moisture, not by pouring dripping water.'
      },
      {
        id: 'wudu-feet',
        frontTitle: 'Washing Feet to Ankles 3x',
        frontSubtitle: 'Right Foot First, Then Left',
        frontArabic: 'غَسْلُ الرِّجْلَيْنِ',
        frontBadge: 'Step 8 • Feet & Ankles',
        iconSymbol: '🦶',
        backTitle: 'Wash Feet and Clean Between Toes',
        backArabic: 'غَسْلُ الرِّجْلَيْنِ إِلَى الْكَعْبَيْنِ',
        backTransliteration: 'Ghaslur-rijlayni ilal-ka\'bayn',
        backMeaning: 'Wash right foot thoroughly including heels and ankles 3 times, passing little finger between toes, then wash left foot.',
        backFact: 'Conclude with the Shahadah: all 8 gates of Paradise are opened for the one who completes Wudu and recites it!'
      }
    ]
  },

  // 3. 40 AHADITH (Gems of Prophetic Wisdom)
  'forty-ahadith': {
    title: '40 Ahadith Gems for Children',
    desc: 'Precious sayings and noble teachings of the Prophet Muhammad ﷺ to illuminate daily life.',
    cards: [
      {
        id: 'hadith-niyyah',
        frontTitle: 'Hadith 1: Actions & Intentions',
        frontSubtitle: 'The Foundation of Every Deed',
        frontArabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
        frontBadge: 'Wisdom #1 • Pure Sincerity',
        iconSymbol: '💎',
        backTitle: 'Innamal A\'malu Bin-Niyyat',
        backArabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَّا نَوَىٰ',
        backTransliteration: 'Innamal a\'mālu bin-niyyāt',
        backMeaning: 'Actions are judged by intentions, and every person will get the reward according to what he intended.',
        backFact: 'Always make your intention pure for Allah before studying, praying, helping parents, or doing good.'
      },
      {
        id: 'hadith-brotherhood',
        frontTitle: 'Hadith 2: Golden Rule of Love',
        frontSubtitle: 'Loving for Your Brother',
        frontArabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ يُحِبَّ لِأَخِيهِ',
        frontBadge: 'Wisdom #2 • True Faith',
        iconSymbol: '❤️',
        backTitle: 'True Love for Others',
        backArabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        backTransliteration: 'La yu\'minu ahadukum hatta yuhibba li-akhihi ma yuhibbu linafsih',
        backMeaning: 'None of you truly believes until he loves for his brother (and sister) what he loves for himself.',
        backFact: 'Celebrate your friends\' happiness, share your toys and snacks, and wish goodness for everyone.'
      },
      {
        id: 'hadith-quran',
        frontTitle: 'Hadith 3: The Best of You',
        frontSubtitle: 'Learning & Teaching Quran',
        frontArabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ',
        frontBadge: 'Wisdom #3 • Quran Noble Rank',
        iconSymbol: '🌟',
        backTitle: 'Khayrukum Man Ta\'allama',
        backArabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
        backTransliteration: 'Khayrukum man ta\'allamal-Qur\'āna wa \'allamah',
        backMeaning: 'The best among you are those who learn the Holy Quran and teach it to others.',
        backFact: 'Every letter recited brings 10 Hasanat (rewards); Alif-Lam-Meem is not one letter, but three!'
      },
      {
        id: 'hadith-cleanliness',
        frontTitle: 'Hadith 4: Cleanliness is Faith',
        frontSubtitle: 'Purification of Soul & Body',
        frontArabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
        frontBadge: 'Wisdom #4 • Purity & Faith',
        iconSymbol: '🧼',
        backTitle: 'At-Tahooru Shatrul-Iman',
        backArabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ وَالْحَمْدُ لِلّٰهِ تَمْلَأُ الْمِيزَانَ',
        backTransliteration: 'At-tahūru shatrul-īmān',
        backMeaning: 'Cleanliness is half of faith, and saying "Alhamdulillah" fills the heavenly scale with good deeds.',
        backFact: 'Keep your clothes, teeth, bedroom, and classroom clean as part of your Islamic character.'
      },
      {
        id: 'hadith-speech',
        frontTitle: 'Hadith 5: Speak Good or Silent',
        frontSubtitle: 'Guarding the Tongue',
        frontArabic: 'فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        frontBadge: 'Wisdom #5 • Gentle Speech',
        iconSymbol: '🗣️',
        backTitle: 'Noble Guarding of Speech',
        backArabic: 'مَنْ كَانَ يُؤْمِنُ بِاللّٰهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        backTransliteration: 'Man kāna yu\'minu billāhi wal-yawmil-ākhir fal-yaqul khayran aw liyasmut',
        backMeaning: 'Whoever believes in Allah and the Last Day, let him speak what is good or remain silent.',
        backFact: 'Kind words heal hearts; avoid insults, gossip (Gheebah), or hurtful jokes.'
      },
      {
        id: 'hadith-smiling',
        frontTitle: 'Hadith 6: Smiling is Charity',
        frontSubtitle: 'Sadaqah Without Spending Money',
        frontArabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ',
        frontBadge: 'Wisdom #6 • Joyful Sadaqah',
        iconSymbol: '😊',
        backTitle: 'Tabassumuka fi Wajhi Akhika',
        backArabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
        backTransliteration: 'Tabassumuka fī wajhi akhīka laka sadaqah',
        backMeaning: 'Your smiling in the face of your brother is charity for you.',
        backFact: 'The Prophet Muhammad ﷺ was known as the most frequently smiling person among his companions.'
      },
      {
        id: 'hadith-anger',
        frontTitle: 'Hadith 7: Do Not Get Angry',
        frontSubtitle: 'Self-Control & Patience',
        frontArabic: 'لَا تَغْضَبْ',
        frontBadge: 'Wisdom #7 • Emotional Strength',
        iconSymbol: '🛡️',
        backTitle: 'La Taghdab (Do Not Anger)',
        backArabic: 'قَالَ رَجُلٌ: أَوْصِنِي ، قَالَ: لَا تَغْضَبْ (فَرَدَّدَ مِرَارًا)',
        backTransliteration: 'Lā taghdab',
        backMeaning: 'A man said to the Prophet ﷺ: "Advise me." The Prophet replied: "Do not become angry," repeating it several times.',
        backFact: 'When feeling anger: say A\'udhu billah, make Wudu with cool water, sit down if standing, and stay calm.'
      },
      {
        id: 'hadith-gentleness',
        frontTitle: 'Hadith 8: Allah Loves Gentleness',
        frontSubtitle: 'Rifq in All Matters',
        frontArabic: 'إِنَّ اللّٰهَ رَفِيقٌ يُحِبُّ الرِّفْقَ',
        frontBadge: 'Wisdom #8 • Compassion',
        iconSymbol: '🕊️',
        backTitle: 'Innallaha Rafeequn',
        backArabic: 'إِنَّ اللّٰهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ',
        backTransliteration: 'Innallāha rafīqun yuhibbur-rifqa fil-amri kullih',
        backMeaning: 'Allah is gentle and loves gentleness in all matters. Gentleness beautifies everything it enters.',
        backFact: 'Treat animals, younger siblings, and friends with tender care, patience, and warmth.'
      }
    ]
  },

  // 4. SEERAH & LIFE OF THE PROPHET ﷺ
  'seerah-prophets': {
    title: 'Seerah: Life of Prophet Muhammad ﷺ',
    desc: 'The inspiring journey, noble milestones, and timeless character of the Final Messenger ﷺ.',
    cards: [
      {
        id: 'seerah-birth',
        frontTitle: 'The Blessed Birth in Makkah',
        frontSubtitle: 'Year of the Elephant (571 CE)',
        frontArabic: 'مَوْلِدُ النَّبِيِّ ﷺ',
        frontBadge: 'Milestone 1 • Dawn of Mercy',
        iconSymbol: '🌙',
        backTitle: 'Birth of Muhammad ﷺ',
        backArabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِيْنَ',
        backTransliteration: 'Wa ma arsalnāka illā rahmatan lil-\'ālamīn',
        backMeaning: 'Born an orphan in Makkah in the noble tribe of Quraysh. His mother Aminah and grandfather Abdul-Muttalib loved him dearly.',
        backFact: 'Allah sent him as a universal mercy to mankind, jinn, and all of creation.'
      },
      {
        id: 'seerah-trustworthy',
        frontTitle: 'As-Sadiq & Al-Ameen',
        frontSubtitle: 'Truthful & Trustworthy',
        frontArabic: 'الصَّادِقُ الْأَمِيْنُ',
        frontBadge: 'Milestone 2 • Noble Youth',
        iconSymbol: '🤝',
        backTitle: 'The Most Trusted in Makkah',
        backArabic: 'الصَّادِقُ الْأَمِيْنُ فِي قَوْمِهِ',
        backTransliteration: 'As-Sādiqul-Amīn',
        backMeaning: 'Even before prophethood, everyone in Arabia knew him for honesty, never telling a lie or breaking a promise.',
        backFact: 'When rebuilding the Kaaba, the chieftains chose him to place the Black Stone (Hajar al-Aswad) in place.'
      },
      {
        id: 'seerah-revelation',
        frontTitle: 'First Revelation in Cave Hira',
        frontSubtitle: 'The Command: "Iqra!" (Read)',
        frontArabic: 'غَارُ حِرَاء • اقْرَأْ',
        frontBadge: 'Milestone 3 • Prophethood',
        iconSymbol: '📜',
        backTitle: 'Angel Jibreel Appears in Ramadan',
        backArabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
        backTransliteration: 'Iqra\' bismi Rabbikal-ladhī khalaq',
        backMeaning: 'At age 40 during deep reflection in Cave Hira, Angel Jibreel came with the very first divine words of the Quran.',
        backFact: 'Islam placed knowledge, reading, and learning in the Name of Allah as the foundation of faith.'
      },
      {
        id: 'seerah-isra',
        frontTitle: 'Al-Isra wal-Mi\'raj',
        frontSubtitle: 'The Miraculous Night Journey',
        frontArabic: 'الْإِسْرَاءُ وَالْمِعْرَاجُ',
        frontBadge: 'Milestone 4 • Sacred Ascension',
        iconSymbol: '✨',
        backTitle: 'Journey from Makkah to Jerusalem',
        backArabic: 'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا',
        backTransliteration: 'Subhānal-ladhī asrā bi-\'abdihī laylā',
        backMeaning: 'Traveled on the Buraq to Al-Aqsa, led all Prophets in prayer, and ascended to the Heavens to receive 5 daily prayers.',
        backFact: 'Our daily 5 prayers are a direct gift brought down from the presence of Allah during the Mi\'raj.'
      },
      {
        id: 'seerah-hijrah',
        frontTitle: 'The Great Hijrah to Madinah',
        frontSubtitle: 'Beginning of the Islamic Calendar (622 CE)',
        frontArabic: 'الْهِجْرَةُ النَّبَوِيَّةُ',
        frontBadge: 'Milestone 5 • Migration',
        iconSymbol: '🐪',
        backTitle: 'Madinah Welcomes the Prophet ﷺ',
        backArabic: 'طَلَعَ الْبَدْرُ عَلَيْنَا مِنْ ثَنِيَّاتِ الْوَدَاعِ',
        backTransliteration: 'Tala\'al-badru \'alaynā',
        backMeaning: 'Migrated with Abu Bakr (RA) to Yathrib (Madinah). The Ansar welcomed the Muhajirun with unconditional brotherhood.',
        backFact: 'He built the Prophet\'s Mosque (Masjid an-Nabawi) working with his own hands alongside companions.'
      },
      {
        id: 'seerah-mercy',
        frontTitle: 'Universal Mercy & Character',
        frontSubtitle: 'Gentle to Children and Animals',
        frontArabic: 'خُلُقُهُ الْقُرْآنُ',
        frontBadge: 'Milestone 6 • Perfect Akhlaq',
        iconSymbol: '🌸',
        backTitle: 'His Character was the Quran',
        backArabic: 'كَانَ خُلُقُهُ الْقُرْآنَ',
        backTransliteration: 'Kāna khuluquhul-Qur\'ān',
        backMeaning: 'Mother Aisha (RA) described his noble personality: "His character was a walking translation of the Quran."',
        backFact: 'He carried his grandchildren Hasan and Husayn on his shoulders, kissed them, and prayed for all children.'
      },
      {
        id: 'seerah-fath',
        frontTitle: 'The Peaceful Conquest of Makkah',
        frontSubtitle: 'Humility and Forgiveness (8 AH)',
        frontArabic: 'فَتْحُ مَكَّةَ الْمُبَارَكُ',
        frontBadge: 'Milestone 7 • Noble Pardon',
        iconSymbol: '🕊️',
        backTitle: 'No Retribution Against Enemies',
        backArabic: 'لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ ، اذْهَبُوا فَأَنْتُمُ الطُّلَقَاءُ',
        backTransliteration: 'Lā tathrība \'alaykumul-yawm',
        backMeaning: 'Entered Makkah with his head bowed low on his camel in humility, forgiving all those who had once persecuted him.',
        backFact: 'He cleansed the Kaaba of all 360 idols, restoring it to pure Tawhid established by Prophet Ibrahim (AS).'
      },
      {
        id: 'seerah-farewell',
        frontTitle: 'The Farewell Pilgrimage & Sermon',
        frontSubtitle: 'Universal Human Rights (10 AH)',
        frontArabic: 'خُطْبَةُ حَجَّةِ الْوَدَاعِ',
        frontBadge: 'Milestone 8 • Final Guidance',
        iconSymbol: '🌍',
        backTitle: 'All Humanity is Equal in Islam',
        backArabic: 'أَلَا لَا فَضْلَ لِعَرَبِيٍّ عَلَىٰ أَعْجَمِيٍّ إِلَّا بِالتَّقْوَىٰ',
        backTransliteration: 'Lā fadla li-\'arabiyyin \'alā \'ajamiyyin illā bit-taqwā',
        backMeaning: 'Delivered his farewell address on Mount Arafat: no white is superior to black, nor Arab over non-Arab except by piety.',
        backFact: 'He left behind the Holy Quran and his authentic Sunnah as an infallible guide for all generations.'
      }
    ]
  },

  // 5. RAMADAN & FASTING (Sawm)
  'ramadan-fasting': {
    title: 'Ramadan & Fasting (Sawm)',
    desc: 'The blessed month of Quran, fasting, Taraweeh, Laylatul Qadr, and joyful Eid-ul-Fitr.',
    cards: [
      {
        id: 'ramadan-crescent',
        frontTitle: 'Hilal Ramadan (The Crescent)',
        frontSubtitle: 'Welcoming the Sacred Month',
        frontArabic: 'هِلَالُ رَمَضَانَ',
        frontBadge: 'Card 1 • Month of Mercy',
        iconSymbol: '🌙',
        backTitle: 'Welcoming Ramadan with Dua',
        backArabic: 'اللّٰهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيْمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ',
        backTransliteration: 'Allāhumma ahillahu \'alaynā bil-amni wal-īmān',
        backMeaning: 'When the new crescent is sighted: O Allah, bring this moon upon us with peace, faith, safety, and Islam.',
        backFact: 'In Ramadan, the gates of Paradise (Jannah) are wide open, and devils are chained.'
      },
      {
        id: 'ramadan-suhoor',
        frontTitle: 'The Barakah of Suhoor',
        frontSubtitle: 'Pre-Dawn Sunnah Meal',
        frontArabic: 'بَرَكَةُ السَّحُوْرِ',
        frontBadge: 'Card 2 • Blessed Breakfast',
        iconSymbol: '🥣',
        backTitle: 'Eat Suhoor for it has Barakah',
        backArabic: 'تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً',
        backTransliteration: 'Tasahharū fa-inna fis-sahūri barakah',
        backMeaning: 'Eat a nourishing pre-dawn meal before Fajr azan; the Prophet ﷺ said angels send blessings on those eating Suhoor.',
        backFact: 'Even a sip of water or a single date qualifies for the reward of eating Suhoor.'
      },
      {
        id: 'ramadan-sawm',
        frontTitle: 'Fasting of the Heart & Senses',
        frontSubtitle: 'More Than Just Avoiding Food',
        frontArabic: 'الصَّوْمُ جُنَّةٌ',
        frontBadge: 'Card 3 • Shield of Piety',
        iconSymbol: '🛡️',
        backTitle: 'Fasting is a Protective Shield',
        backArabic: 'الصِّيَامُ جُنَّةٌ فَلَا يَرْفُثْ وَلَا يَجْهَلْ',
        backTransliteration: 'As-Siyāmu junnah',
        backMeaning: 'True fasting means guarding the eyes, ears, and tongue from bad words, anger, and disobedience.',
        backFact: 'If someone provokes you during fasting, say gently: "Inni Sa\'im" (I am fasting).'
      },
      {
        id: 'ramadan-iftar',
        frontTitle: 'Joyful Iftar with Dates & Water',
        frontSubtitle: 'Sunnah Dua at Sunset',
        frontArabic: 'دُعَاءُ الْإِفْطَارِ',
        frontBadge: 'Card 4 • Sunset Joy',
        iconSymbol: '🌴',
        backTitle: 'Dua for Breaking Fast',
        backArabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ',
        backTransliteration: 'Dhahabadh-dhama\'u wab-tallatil-\'urūqu wa thabatal-ajru inshā\'Allāh',
        backMeaning: 'The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
        backFact: 'The supplication (Dua) of a fasting person at the moment of Iftar is never rejected by Allah.'
      },
      {
        id: 'ramadan-taraweeh',
        frontTitle: 'Taraweeh Night Prayers',
        frontSubtitle: 'Standing in Night Devotion (Qiyam)',
        frontArabic: 'صَلَاةُ التَّرَاوِيْحِ',
        frontBadge: 'Card 5 • Quran at Night',
        iconSymbol: '🕌',
        backTitle: 'Listening to the Quran Recited',
        backArabic: 'مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
        backTransliteration: 'Man qāma Ramadāna īmānan wahtisāban',
        backMeaning: 'Whoever stands in night prayer during Ramadan with sincere faith will have his past sins forgiven.',
        backFact: 'Mosques worldwide complete the entire recitation of the Holy Quran during Taraweeh prayers.'
      },
      {
        id: 'ramadan-laylatul-qadr',
        frontTitle: 'Laylatul Qadr (Night of Power)',
        frontSubtitle: 'Better than 1,000 Months',
        frontArabic: 'لَيْلَةُ الْقَدْرِ',
        frontBadge: 'Card 6 • Holiest Night',
        iconSymbol: '⭐',
        backTitle: 'Dua of Mother Aisha (RA)',
        backArabic: 'اللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
        backTransliteration: 'Allāhumma innaka \'Afuwwun tuhibbul-\'afwa fa\'fu \'annī',
        backMeaning: 'O Allah! You are Most Forgiving and You love forgiveness, so forgive me! Sought in the last 10 odd nights.',
        backFact: 'Worship on this single night earns a reward greater than 83 years and 4 months of continuous worship!'
      },
      {
        id: 'ramadan-zakat-fitr',
        frontTitle: 'Zakat-ul-Fitr (Purifying Charity)',
        frontSubtitle: 'Ensuring Everyone Celebrates Eid',
        frontArabic: 'زَكَاةُ الْفِطْرِ',
        frontBadge: 'Card 7 • Helping Needy',
        iconSymbol: '🌾',
        backTitle: 'Given Before Eid Prayer',
        backArabic: 'طُهْرَةً لِلصَّائِمِ مِنَ اللَّغْوِ وَطُعْمَةً لِلْمَسَاكِينِ',
        backTransliteration: 'Tuhratan lis-sā\'imi wa tu\'matan lil-masākīn',
        backMeaning: 'Given in the form of staple food or currency to poor families before the Eid prayer so no one is hungry.',
        backFact: 'Zakat-ul-Fitr purifies any minor shortcomings during our month of fasting.'
      },
      {
        id: 'ramadan-eid',
        frontTitle: 'Eid-ul-Fitr Celebration',
        frontSubtitle: 'Day of Gratitude, Takbeerat & Joy',
        frontArabic: 'عِيْدُ الْفِطْرِ الْمُبَارَكُ',
        frontBadge: 'Card 8 • Grand Celebration',
        iconSymbol: '🎉',
        backTitle: 'Takbeerat of Eid',
        backArabic: 'اللّٰهُ أَكْبَرُ ، اللّٰهُ أَكْبَرُ ، لَا إِلٰهَ إِلَّا اللّٰهُ ، وَاللّٰهُ أَكْبَرُ ، اللّٰهُ أَكْبَرُ ، وَلِلّٰهِ الْحَمْدُ',
        backTransliteration: 'Allahu Akbar, Allahu Akbar, La ilaha illallah...',
        backMeaning: 'Chant Takbeerat on the way to the Eid prayer ground, wear clean new clothes, perfume, and greet family warmly.',
        backFact: 'It is Sunnah to eat an odd number of dates before leaving for the Eid-ul-Fitr prayer.'
      }
    ]
  },

  // 6. ISLAMIC MANNERS & AKHLAQ
  'islamic-manners': {
    title: 'Islamic Manners & Noble Akhlaq',
    desc: 'Golden Sunnah etiquette for home, school, dining, speech, and compassion.',
    cards: [
      {
        id: 'manners-salam',
        frontTitle: 'The Sunnah Greeting (Salam)',
        frontSubtitle: 'Spreading Peace to All',
        frontArabic: 'السَّلَامُ عَلَيْكُمْ',
        frontBadge: 'Manner 1 • Greeting of Peace',
        iconSymbol: '🤝',
        backTitle: 'Peace, Mercy & Blessings',
        backArabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ',
        backTransliteration: 'Assalāmu \'alaikum wa rahmatullāhi wa barakātuh',
        backMeaning: 'The greeting of the angels and dwellers of Paradise. Greet people you know and people you do not know.',
        backFact: 'Saying the full Salam brings 30 Hasanat (good deed points) into your heavenly book.'
      },
      {
        id: 'manners-eating',
        frontTitle: 'Etiquette of Eating & Drinking',
        frontSubtitle: 'Right Hand & Bismillah',
        frontArabic: 'آدَابُ الطَّعَامِ',
        frontBadge: 'Manner 2 • Table Sunnah',
        iconSymbol: '🍽️',
        backTitle: 'Eat with Right Hand & What is Near',
        backArabic: 'سَمِّ اللّٰهَ ، وَكُلْ بِيَمِينِكَ ، وَكُلْ مِمَّا يَلِيكَ',
        backTransliteration: 'Sammi-llāha wa kul bi-yamīnika wa kul mimmā yalīk',
        backMeaning: 'The Prophet ﷺ advised young Umar ibn Abi Salama: "Say Bismillah, eat with your right hand, and eat from what is near you."',
        backFact: 'Drink while sitting down in three calm sips, praising Allah after finishing with Alhamdulillah.'
      },
      {
        id: 'manners-parents',
        frontTitle: 'Honouring Parents (Birr al-Walidayn)',
        frontSubtitle: 'Kindness, Respect & Dua',
        frontArabic: 'بِرُّ الْوَالِدَيْنِ',
        frontBadge: 'Manner 3 • High Paradise Rank',
        iconSymbol: '❤️',
        backTitle: 'Dua for Beloved Parents',
        backArabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        backTransliteration: 'Rabbir-hamhumā kamā rabbayānī saghīrā',
        backMeaning: 'My Lord, have mercy upon them both even as they nourished, protected, and raised me when I was a little child.',
        backFact: 'Paradise lies at the feet of mothers, and the father is the middle gate of Paradise.'
      },
      {
        id: 'manners-sneezing',
        frontTitle: 'Sneezing & Yawning Etiquette',
        frontSubtitle: 'Praising & Suppressing',
        frontArabic: 'آدَابُ الْعُطَاسِ',
        frontBadge: 'Manner 4 • Health & Sunnah',
        iconSymbol: '🤧',
        backTitle: 'What to Say When Sneezing',
        backArabic: 'الْحَمْدُ لِلّٰهِ • يَرْحَمُكَ اللّٰهُ • يَهْدِيكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ',
        backTransliteration: 'Alhamdulillah • Yarhamukallah • Yahdikumullah',
        backMeaning: 'Cover your mouth when sneezing and say "Alhamdulillah". A Muslim listener says "Yarhamukallah" (May Allah have mercy on you).',
        backFact: 'When yawning, cover your mouth with the back of your left hand to suppress it respectfully.'
      },
      {
        id: 'manners-path',
        frontTitle: 'Removing Harm from Paths',
        frontSubtitle: 'Caring for Public Spaces',
        frontArabic: 'إِمَاطَةُ الْأَذَىٰ عَنِ الطَّرِيقِ',
        frontBadge: 'Manner 5 • Everyday Sadaqah',
        iconSymbol: '🧹',
        backTitle: 'Imatat al-Adha \'anit-Tariq',
        backArabic: 'إِمَاطَةُ الْأَذَىٰ عَنِ الطَّرِيقِ صَدَقَةٌ',
        backTransliteration: 'Imātatul-adhā \'anit-tarīqi sadaqah',
        backMeaning: 'Picking up trash, stones, thorns, or slippery banana peels from the path so nobody trips is counted as charity.',
        backFact: 'A man was granted Paradise simply because he cut away a thorny branch blocking Muslims on a footpath.'
      },
      {
        id: 'manners-honesty',
        frontTitle: 'Truthfulness (Sidq)',
        frontSubtitle: 'Never Telling Lies',
        frontArabic: 'الصِّدْقُ يَهْدِي إِلَى الْبِرِّ',
        frontBadge: 'Manner 6 • Noble Character',
        iconSymbol: '💎',
        backTitle: 'Truth Leads to Righteousness',
        backArabic: 'إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
        backTransliteration: 'Innas-sidqa yahdī ilal-birri wa innal-birra yahdī ilal-Jannah',
        backMeaning: 'Truthfulness leads to piety, and piety leads to Paradise. A person continues to speak truth until registered as truthful.',
        backFact: 'Even in playful jokes, a Muslim never fabricates lies or makes fun of others.'
      },
      {
        id: 'manners-elders',
        frontTitle: 'Respecting Elders & Loving Young',
        frontSubtitle: 'Islamic Social Harmony',
        frontArabic: 'تَوْقِيرُ الْكَبِيرِ وَرَحْمَةُ الصَّغِيرِ',
        frontBadge: 'Manner 7 • Golden Harmony',
        iconSymbol: '👴',
        backTitle: 'Belonging to the Prophet\'s Way',
        backArabic: 'لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا',
        backTransliteration: 'Laysa minnā man lam yarham saghīranā wa yuwaqqir kabīranā',
        backMeaning: 'He is not one of us who does not show tenderness to our young ones and reverence to our elders.',
        backFact: 'Give up your seat on a bus to an elder, listen politely, and help small children with a loving smile.'
      },
      {
        id: 'manners-animals',
        frontTitle: 'Kindness to Animals & Nature',
        frontSubtitle: 'Universal Compassion',
        frontArabic: 'الرَّحْمَةُ بِالْحَيَوَانِ',
        frontBadge: 'Manner 8 • Stewardship',
        iconSymbol: '🐾',
        backTitle: 'Mercy to Every Living Soul',
        backArabic: 'فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ',
        backTransliteration: 'Fī kulli kabidin ratbatin ajr',
        backMeaning: 'There is a heavenly reward for serving and being compassionate to every living creature.',
        backFact: 'A person was forgiven all past sins for drawing cool water in a leather shoe to save a thirsty dog.'
      }
    ]
  },

  // 7. ISLAMIC QUIZZES (3D Flip Question & Answer Cards)
  'islamic-quizzes': {
    title: 'Islamic Quiz & Knowledge Flashcards',
    desc: 'Test your Islamic knowledge! Read the riddle or question on the front, then flip to reveal the answer!',
    cards: [
      {
        id: 'quiz-first-word',
        frontTitle: 'What was the first word of the Quran revealed?',
        frontSubtitle: 'Revealed to Prophet Muhammad ﷺ in Cave Hira',
        frontArabic: 'مَا هِيَ أَوَّلُ كَلِمَةٍ نَزَلَتْ مِنَ الْقُرْآنِ؟',
        frontBadge: 'Quiz #1 • Holy Quran',
        iconSymbol: '❓',
        backTitle: 'Answer: IQRA! (Read / Proclaim)',
        backArabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
        backTransliteration: 'Iqra\' bismi Rabbikal-ladhī khalaq',
        backMeaning: 'The first word revealed was "Iqra" (Read!) from Surah Al-Alaq (96:1), through Angel Jibreel.',
        backFact: 'This emphasizes that education, reading, and literacy in the Name of Allah are sacred duties.'
      },
      {
        id: 'quiz-prophet-ark',
        frontTitle: 'Which Prophet built the massive Ark?',
        frontSubtitle: 'Built by divine command before the Great Deluge',
        frontArabic: 'مَنْ هُوَ النَّبِيُّ الَّذِي بَنَى السَّفِينَةَ؟',
        frontBadge: 'Quiz #2 • Stories of Prophets',
        iconSymbol: '🚢',
        backTitle: 'Answer: Prophet Nuh (Noah) عليه السلام',
        backArabic: 'نَبِيُّ اللّٰهِ نُوحٌ عَلَيْهِ السَّلَامُ',
        backTransliteration: 'Nabiyyullāh Nūh \'alayhis-salām',
        backMeaning: 'Prophet Nuh preached to his people for 950 years with boundless patience before building the Ark.',
        backFact: 'Pairs of every animal and sincere believers boarded the Ark to be saved from the flood waters.'
      },
      {
        id: 'quiz-heart-quran',
        frontTitle: 'Which Surah is known as the "Heart of the Quran"?',
        frontSubtitle: 'Beloved Surah frequently recited for blessings',
        frontArabic: 'مَا هِيَ قَلْبُ الْقُرْآنِ الْكَرِيْمِ؟',
        frontBadge: 'Quiz #3 • Surah Knowledge',
        iconSymbol: '💖',
        backTitle: 'Answer: Surah Ya-Sin (36)',
        backArabic: 'سُوْرَةُ يٰسٓ',
        backTransliteration: 'Sūrah Yā-Sīn',
        backMeaning: 'The Prophet ﷺ said: "Everything has a heart, and the heart of the Holy Quran is Surah Ya-Sin."',
        backFact: 'It contains powerful proofs of the Oneness of Allah, resurrection, and the beauty of creation.'
      },
      {
        id: 'quiz-greatest-ayah',
        frontTitle: 'What is the greatest single Ayah in the Quran?',
        frontSubtitle: 'The Verse of the Throne in Surah Al-Baqarah',
        frontArabic: 'مَا هِيَ أَعْظَمُ آيَةٍ فِي الْقُرْآنِ؟',
        frontBadge: 'Quiz #4 • Protection Ayah',
        iconSymbol: '👑',
        backTitle: 'Answer: Ayatul Kursi (2:255)',
        backArabic: 'آيَةُ الْكُرْسِيِّ • اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        backTransliteration: 'Allāhu lā ilāha illā huwal-Hayyul-Qayyūm',
        backMeaning: 'Ayatul Kursi describes Allah\'s Eternal Life, Power, Knowledge, and Throne encompassing heavens and earth.',
        backFact: 'Whoever recites Ayatul Kursi after every obligatory prayer, nothing stands between him and Jannah except death!'
      },
      {
        id: 'quiz-cradle-prophet',
        frontTitle: 'Which Prophet spoke miraculously as a newborn infant?',
        frontSubtitle: 'Spoke from the cradle to defend his pure mother',
        frontArabic: 'مَنِ النَّبِيُّ الَّذِي تَكَلَّمَ فِي الْمَهْدِ صَبِيًّا؟',
        frontBadge: 'Quiz #5 • Miracles',
        iconSymbol: '👶',
        backTitle: 'Answer: Prophet \'Isa (Jesus) عليه السلام',
        backArabic: 'نَبِيُّ اللّٰهِ عِيسَى ابْنُ مَرْيَمَ عَلَيْهِ السَّلَامُ',
        backTransliteration: '\'Īsā ibn Maryam \'alayhis-salām',
        backMeaning: 'Prophet \'Isa said as an infant in the cradle: "Indeed, I am the servant of Allah. He has given me the Scripture and made me a Prophet."',
        backFact: 'Recorded in Surah Maryam (19:30), proving his mother Maryam\'s purity beyond doubt.'
      },
      {
        id: 'quiz-gate-fasting',
        frontTitle: 'What is the special gate of Jannah for fasting people?',
        frontSubtitle: 'Only those who fast will enter through it',
        frontArabic: 'مَا اسْمُ بَابِ الْجَنَّةِ لِلصَّائِمِينَ؟',
        frontBadge: 'Quiz #6 • Jannah Gates',
        iconSymbol: '🚪',
        backTitle: 'Answer: Bab Ar-Rayyan',
        backArabic: 'بَابُ الرَّيَّانِ فِي الْجَنَّةِ',
        backTransliteration: 'Bāb Ar-Rayyān',
        backMeaning: 'The Prophet ﷺ explained: "In Paradise there is a gate called Ar-Rayyan, through which only those who fasted will enter."',
        backFact: 'Once the fasting believers enter through it, the gate is sealed and no one else enters after them.'
      },
      {
        id: 'quiz-companion-cave',
        frontTitle: 'Who accompanied Prophet Muhammad ﷺ during Hijrah?',
        frontSubtitle: 'The First Caliph and closest loyal friend',
        frontArabic: 'مَنْ كَانَ رَفِيقَ النَّبِيِّ ﷺ فِي الْغَارِ وَالْهِجْرَةِ؟',
        frontBadge: 'Quiz #7 • Noble Sahabah',
        iconSymbol: '🛡️',
        backTitle: 'Answer: Abu Bakr As-Siddiq (RA)',
        backArabic: 'سَيِّدُنَا أَبُو بَكْرٍ الصِّدِّيقُ رَضِيَ اللّٰهُ عَنْهُ',
        backTransliteration: 'Abū Bakr As-Siddīq',
        backMeaning: 'Honored in the Quran as "the second of the two when they were in the cave (Thawr)" [9:40].',
        backFact: 'The Prophet ﷺ comforted him in the cave: "Do not grieve; indeed Allah is with us."'
      },
      {
        id: 'quiz-highest-jannah',
        frontTitle: 'What is the highest and supreme level of Paradise?',
        frontSubtitle: 'Directly beneath the Throne of the Most Merciful',
        frontArabic: 'مَا هِيَ أَعْلَىٰ دَرَجَاتِ الْجَنَّةِ؟',
        frontBadge: 'Quiz #8 • Eternal Bliss',
        iconSymbol: '🏰',
        backTitle: 'Answer: Jannat al-Firdaws al-A\'la',
        backArabic: 'جَنَّةُ الْفِرْدَوْسِ الْأَعْلَىٰ',
        backTransliteration: 'Jannatul-Firdawsil-A\'lā',
        backMeaning: 'The Prophet ﷺ instructed: "When you ask Allah for Paradise, ask Him for Al-Firdaws, for it is the highest part of Jannah."',
        backFact: 'From Al-Firdaws gush forth the four celestial rivers of Paradise: water, milk, honey, and pure nectar.'
      }
    ]
  },

  // 8. SACRED SHORT SURAHS & PROTECTION
  'quranic-surahs': {
    title: 'Short Surahs & Divine Protection',
    desc: 'Sacred short Surahs with Arabic calligraphy, English translation, and when to recite.',
    cards: [
      {
        id: 'surah-fatihah',
        frontTitle: 'Surah Al-Fatihah (The Opening)',
        frontSubtitle: 'Umm al-Quran (Mother of the Book)',
        frontArabic: 'سُورَةُ الْفَاتِحَةِ',
        frontBadge: 'Surah 1 • 7 Verses',
        iconSymbol: '📖',
        backTitle: 'The Greatest Surah in the Quran',
        backArabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ • الرَّحْمَٰنِ الرَّحِيمِ • مَالِكِ يَوْمِ الدِّينِ',
        backTransliteration: 'Alhamdu lillāhi Rabbil-\'ālamīn',
        backMeaning: 'All praise is for Allah, Lord of all the worlds. The Most Gracious, the Most Merciful. Master of the Day of Judgment.',
        backFact: 'Recited at least 17 times every single day in the 5 obligatory prayers.'
      },
      {
        id: 'surah-ikhlas',
        frontTitle: 'Surah Al-Ikhlas (Purity of Faith)',
        frontSubtitle: 'Equal to 1/3 of the Holy Quran',
        frontArabic: 'سُورَةُ الْإِخْلَاصِ',
        frontBadge: 'Surah 112 • Pure Tawhid',
        iconSymbol: '☝️',
        backTitle: 'Absolute Oneness of Allah',
        backArabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ • اللّٰهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        backTransliteration: 'Qul Huwallāhu Ahad • Allāhus-Samad',
        backMeaning: 'Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.',
        backFact: 'Reciting it 3 times earns the reward of completing the entire Quran!'
      },
      {
        id: 'surah-falaq',
        frontTitle: 'Surah Al-Falaq (The Daybreak)',
        frontSubtitle: 'Seeking Refuge from Darkness & Envy',
        frontArabic: 'سُورَةُ الْفَلَقِ',
        frontBadge: 'Surah 113 • Divine Shield',
        iconSymbol: '🌅',
        backTitle: 'Refuge with the Lord of Dawn',
        backArabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • مِن شَرِّ مَا خَلَقَ',
        backTransliteration: 'Qul a\'ūdhu bi-Rabbil-falaq',
        backMeaning: 'Say: I seek refuge in the Lord of daybreak from the evil of that which He created, from darkness, and from the envier.',
        backFact: 'Recited with Surah An-Nas before sleeping and in morning/evening Adhkar for safety.'
      },
      {
        id: 'surah-nas',
        frontTitle: 'Surah An-Nas (Mankind)',
        frontSubtitle: 'Protection from Whispers of Shaytan',
        frontArabic: 'سُورَةُ النَّاسِ',
        frontBadge: 'Surah 114 • Final Surah',
        iconSymbol: '🛡️',
        backTitle: 'Refuge with the King of Mankind',
        backArabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ • مَلِكِ النَّاسِ • إِلَٰهِ النَّاسِ',
        backTransliteration: 'Qul a\'ūdhu bi-Rabbin-nās',
        backMeaning: 'Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the whisperer who withdraws.',
        backFact: 'Protects the human heart from doubts, anxiety, and harmful whispers.'
      },
      {
        id: 'surah-kawthar',
        frontTitle: 'Surah Al-Kawthar (Abundance)',
        frontSubtitle: 'The Shortest Surah in the Quran',
        frontArabic: 'سُورَةُ الْكَوْثَرِ',
        frontBadge: 'Surah 108 • 3 Verses',
        iconSymbol: '🌊',
        backTitle: 'Granted Heavenly Abundance',
        backArabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ • فَصَلِّ لِرَبِّكَ وَانْحَرْ • إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
        backTransliteration: 'Innā a\'taynākal-kawthar',
        backMeaning: 'Indeed, We have granted you the Abundance. So pray to your Lord and sacrifice. Indeed, your enemy is the one cut off.',
        backFact: 'Al-Kawthar is a celestial river in Paradise whose water is whiter than milk and sweeter than honey.'
      },
      {
        id: 'surah-asr',
        frontTitle: 'Surah Al-\'Asr (The Declining Time)',
        frontSubtitle: 'The Secret to Success in Life',
        frontArabic: 'سُورَةُ الْعَصْرِ',
        frontBadge: 'Surah 103 • 3 Verses',
        iconSymbol: '⏳',
        backTitle: 'By Time, Humanity is at Loss Except...',
        backArabic: 'وَالْعَصْرِ • إِنَّ الْإِنسَانَ لَفِي خُسْرٍ • إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ',
        backTransliteration: 'Wal-\'Asr • Innal-insāna lafī khusr',
        backMeaning: 'By time, indeed mankind is in loss, except for those who believe, do righteous deeds, and advise each other to truth and patience.',
        backFact: 'Imam ash-Shafi\'i said: If only this Surah had been revealed, it would have been sufficient for mankind.'
      }
    ]
  },

  // 9. ARABIC ALPHABET (Existing)
  'arabic-alphabet': {
    title: 'Arabic Letters & Phonics',
    desc: 'Flip each letter to see its phonetic sound, stroke direction, and delightful Quranic animal word.',
    cards: [
      {
        id: 'alif',
        frontTitle: 'Letter Alif',
        frontSubtitle: 'The First Letter',
        frontArabic: 'ا',
        frontBadge: 'Phonics: Ah',
        backTitle: 'Alif for Asad (Lion 🦁)',
        backArabic: 'أَسَد',
        backTransliteration: 'Asad',
        backMeaning: 'Lion • A noble creature mentioned in the Quran',
        backFact: 'Alif is a vertical stroke written straight down from top to bottom.'
      },
      {
        id: 'baa',
        frontTitle: 'Letter Baa',
        frontSubtitle: '1 Dot Below',
        frontArabic: 'ب',
        frontBadge: 'Phonics: Bah',
        backTitle: 'Baa for Bayt (House 🏠)',
        backArabic: 'بَيْت',
        backTransliteration: 'Bayt',
        backMeaning: 'House / Sanctuary • Like the Holy Kaaba (Baytullah)',
        backFact: 'Baa looks like a boat with a single pearl below it.'
      },
      {
        id: 'taa',
        frontTitle: 'Letter Taa',
        frontSubtitle: '2 Dots Above',
        frontArabic: 'ت',
        frontBadge: 'Phonics: Tah',
        backTitle: 'Taa for Tamr (Dates 🌴)',
        backArabic: 'تَمْر',
        backTransliteration: 'Tamr',
        backMeaning: 'Sweet Dates • The Prophet\'s beloved Sunnah food for Iftar',
        backFact: 'Taa has two smiling eyes looking up from the boat.'
      },
      {
        id: 'thaa',
        frontTitle: 'Letter Thaa',
        frontSubtitle: '3 Dots Above (Soft th)',
        frontArabic: 'ث',
        frontBadge: 'Phonics: Thah',
        backTitle: 'Thaa for Thawb (Garment 👘)',
        backArabic: 'ثَوْب',
        backTransliteration: 'Thawb',
        backMeaning: 'Pure White Garment • Symbolizing modesty and cleanliness',
        backFact: 'Place tongue tip gently against front teeth to pronounce Thaa.'
      },
      {
        id: 'jeem',
        frontTitle: 'Letter Jeem',
        frontSubtitle: '1 Dot Inside Belly',
        frontArabic: 'ج',
        frontBadge: 'Phonics: Jah',
        backTitle: 'Jeem for Jamal (Camel 🐪)',
        backArabic: 'جَمَل',
        backTransliteration: 'Jamal',
        backMeaning: 'Camel • Beautifully mentioned in Surah Al-Ghashiyah',
        backFact: 'Notice how a camel has a hump just like Jeem has a belly!'
      },
      {
        id: 'haa',
        frontTitle: 'Letter Haa (Throaty)',
        frontSubtitle: 'No Dots (Pure breath)',
        frontArabic: 'ح',
        frontBadge: 'Phonics: Hah',
        backTitle: 'Haa for Hajj (Pilgrimage 🕋)',
        backArabic: 'حَجّ',
        backTransliteration: 'Hajj',
        backMeaning: 'The 5th Pillar of Islam • Journey of unity to Makkah',
        backFact: 'Pronounced from the middle of the throat with a warm sigh.'
      }
    ]
  },

  // 10. DAILY DUAS (Existing)
  'daily-duas': {
    title: 'Daily Masnoon Duas',
    desc: 'Sacred words of remembering Allah when waking up, eating, sleeping, leaving home, and traveling.',
    cards: [
      {
        id: 'dua-eating',
        frontTitle: 'Before Eating Food',
        frontSubtitle: 'Blessings on the Table',
        frontArabic: 'بِسْمِ اللّٰهِ',
        frontBadge: 'Sunnah at Meals',
        iconSymbol: '🍽️',
        backTitle: 'Bismillahi wa \'ala Barakatillah',
        backArabic: 'بِسْمِ اللّٰهِ وَعَلَىٰ بَرَكَةِ اللّٰهِ',
        backTransliteration: 'Bismillāhi wa \'alā barakatillāh',
        backMeaning: 'In the Name of Allah and with the blessings of Allah.',
        backFact: 'Saying this protects your meal and multiplies the Barakah for everyone eating.'
      },
      {
        id: 'dua-after-eating',
        frontTitle: 'After Finishing Meal',
        frontSubtitle: 'Heartfelt Gratitude',
        frontArabic: 'الْحَمْدُ لِلّٰهِ',
        frontBadge: 'Thanksgiving',
        iconSymbol: '🤲',
        backTitle: 'Praise to the Provider',
        backArabic: 'الْحَمْدُ لِلّٰهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        backTransliteration: 'Alhamdu lillāhilladhī at\'amanā wa saqānā wa ja\'alanā muslimīn',
        backMeaning: 'All praise belongs to Allah who fed us, quenched our thirst, and made us Muslims.',
        backFact: 'Allah is pleased with His servant who eats a morsel and praises Him for it.'
      },
      {
        id: 'dua-sleeping',
        frontTitle: 'Before Sleeping at Night',
        frontSubtitle: 'Peaceful Night Rest',
        frontArabic: 'بِاسْمِكَ اللّٰهُمَّ',
        frontBadge: 'Bedtime Sunnah',
        iconSymbol: '🌙',
        backTitle: 'In Your Name O Allah',
        backArabic: 'بِاسْمِكَ اللّٰهُمَّ أَمُوتُ وَأَحْيَا',
        backTransliteration: 'Bismika Allāhumma amūtu wa ahyā',
        backMeaning: 'In Your Name, O Allah, I live and I die.',
        backFact: 'The Prophet ﷺ dusted his bed three times and slept on his right side.'
      },
      {
        id: 'dua-leaving-home',
        frontTitle: 'When Leaving Home',
        frontSubtitle: 'Shield of Protection',
        frontArabic: 'تَوَكَّلْتُ عَلَى اللّٰهِ',
        frontBadge: 'Safe Journey',
        iconSymbol: '🚪',
        backTitle: 'Trust in Allah',
        backArabic: 'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
        backTransliteration: 'Bismillāhi tawakkaltu \'alallāh, wa lā hawla wa lā quwwata illā billāh',
        backMeaning: 'In the Name of Allah, I place my trust in Allah; there is no might or power except with Allah.',
        backFact: 'Angels announce: "You are guided, protected, and Shaytan stays far away from you."'
      }
    ]
  },

  // 11. FIVE PILLARS OF ISLAM (Existing)
  'five-pillars': {
    title: 'Five Pillars of Islam',
    desc: 'The firm foundation on which every Muslim builds their faith and character.',
    cards: [
      {
        id: 'pillar-shahadah',
        frontTitle: '1. Shahadah (Declaration)',
        frontSubtitle: 'The First & Supreme Pillar',
        frontArabic: 'الشَّهَادَة',
        frontBadge: 'Pillar 1 • Creed',
        iconSymbol: '☝️',
        backTitle: 'The Testimony of Faith',
        backArabic: 'أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَّسُولُ اللّٰهِ',
        backTransliteration: 'Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan Rasoolullah',
        backMeaning: 'I bear witness that there is no god worthy of worship except Allah, and Muhammad is His final Messenger.',
        backFact: 'The key to Paradise (Miftah al-Jannah). It frees the soul from worshipping anything other than the Creator.'
      },
      {
        id: 'pillar-salah',
        frontTitle: '2. Salah (Daily Prayers)',
        frontSubtitle: 'Direct Spiritual Connection',
        frontArabic: 'الصَّلَاة',
        frontBadge: 'Pillar 2 • Daily Worship',
        iconSymbol: '🕌',
        backTitle: 'Five Obligatory Prayers Daily',
        backArabic: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
        backTransliteration: 'Fajr • Dhuhr • \'Asr • Maghrib • \'Isha',
        backMeaning: 'Standing, bowing, and prostrating before Allah five times a day to find peace, guidance, and purification.',
        backFact: 'Salah is the second question asked on the Day of Judgment; if it is sound, all deeds are sound.'
      },
      {
        id: 'pillar-zakat',
        frontTitle: '3. Zakat (Purifying Charity)',
        frontSubtitle: 'Sharing Wealth with the Poor',
        frontArabic: 'الزَّكَاة',
        frontBadge: 'Pillar 3 • Social Compassion',
        iconSymbol: '🪙',
        backTitle: 'Purifying Annual Charity',
        backArabic: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
        backTransliteration: 'Az-Zakāt (2.5% of annual savings)',
        backMeaning: 'Giving a fixed portion (2.5%) of surplus wealth to the poor, orphans, travelers, and widows to purify assets.',
        backFact: 'Zakat comes from the root word meaning "growth and purification"; charity never decreases wealth.'
      },
      {
        id: 'pillar-sawm',
        frontTitle: '4. Sawm (Fasting Ramadan)',
        frontSubtitle: 'Patience & Self-Restraint',
        frontArabic: 'الصَّوْم',
        frontBadge: 'Pillar 4 • Sacred Discipline',
        iconSymbol: '🌙',
        backTitle: 'Fasting from Dawn to Sunset',
        backArabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ',
        backTransliteration: 'As-Sawm fī shahri Ramadān',
        backMeaning: 'Refraining from food, drink, and negative speech from dawn to sunset during Ramadan to attain Taqwa (God-consciousness).',
        backFact: 'Fasting softens the heart and makes us deeply appreciate the blessings of food that millions lack.'
      },
      {
        id: 'pillar-hajj',
        frontTitle: '5. Hajj (Holy Pilgrimage)',
        frontSubtitle: 'Once in a Lifetime to Makkah',
        frontArabic: 'الْحَجّ',
        frontBadge: 'Pillar 5 • Universal Unity',
        iconSymbol: '🕋',
        backTitle: 'Journey to the Sacred Kaaba',
        backArabic: 'وَلِلّٰهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا',
        backTransliteration: 'Labbayk Allāhumma Labbayk',
        backMeaning: 'Pilgrimage to Makkah, Mount Arafat, Mina, and Muzdalifah for those who are physically and financially able.',
        backFact: 'Millions of Muslims from every nation dress in identical simple white Ihram sheets, showing total human equality.'
      }
    ]
  },

  // 12. NAMES OF ALLAH (Existing)
  'names-of-allah': {
    title: 'Asma-ul-Husna (Names of Allah)',
    desc: 'Reflect upon the divine attributes and beautiful names of Allah Almighty.',
    cards: [
      {
        id: 'allah-rahman',
        frontTitle: 'The Most Merciful',
        frontSubtitle: 'All-Encompassing Grace',
        frontArabic: 'الرَّحْمٰن',
        frontBadge: 'Divine Name',
        iconSymbol: '✨',
        backTitle: 'Ar-Rahman',
        backArabic: 'الرَّحْمٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ',
        backTransliteration: 'Ar-Rahmān',
        backMeaning: 'The Entirely Merciful • Whose compassion extends to all creatures in this worldly life without exception.',
        backFact: 'Mentioned 57 times in the Quran and begins 113 of the 114 Surahs in the Holy Book.'
      },
      {
        id: 'allah-rahim',
        frontTitle: 'The Especially Merciful',
        frontSubtitle: 'Gentle to Believers',
        frontArabic: 'الرَّحِيْم',
        frontBadge: 'Divine Name',
        iconSymbol: '💖',
        backTitle: 'Ar-Raheem',
        backArabic: 'وَكَانَ بِالْمُؤْمِنِينَ رَحِيمًا',
        backTransliteration: 'Ar-Raheem',
        backMeaning: 'The Bestower of Continuous Mercy • Who shows special mercy, pardon, and paradise to believers.',
        backFact: 'Allah divided His mercy into 100 parts; He sent 1 part to Earth and saved 99 parts for the Day of Judgment.'
      },
      {
        id: 'allah-malik',
        frontTitle: 'The Sovereign King',
        frontSubtitle: 'Owner of All Creation',
        frontArabic: 'الْمَلِك',
        frontBadge: 'Divine Name',
        iconSymbol: '👑',
        backTitle: 'Al-Malik',
        backArabic: 'فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ',
        backTransliteration: 'Al-Malik',
        backMeaning: 'The Absolute Ruler and Master • To whom belongs all dominion, authority, and creation.',
        backFact: 'Knowing Allah is Al-Malik reminds us that earthly wealth is temporary; real kingdom belongs to Allah.'
      },
      {
        id: 'allah-salam',
        frontTitle: 'The Source of Peace',
        frontSubtitle: 'Flawless & Pure',
        frontArabic: 'السَّلَام',
        frontBadge: 'Divine Name',
        iconSymbol: '🕊️',
        backTitle: 'As-Salam',
        backArabic: 'هُوَ اللَّهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ',
        backTransliteration: 'As-Salam',
        backMeaning: 'The Source of Peace and Safety • Free from all deficiency, who grants tranquility to anxious souls.',
        backFact: 'Paradise is called Dar as-Salam (The Abode of Peace), and our Islamic greeting is Assalamu Alaikum.'
      }
    ]
  }
};
