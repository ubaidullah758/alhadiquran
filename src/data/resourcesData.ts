import { IslamicResource } from '../types';

export const ISLAMIC_RESOURCES_DATA: IslamicResource[] = [
  // ==========================================
  // 1. DAILY DUAS (مسنون دعائیں)
  // ==========================================
  {
    id: 'res-dua-before-sleeping',
    category: 'duas',
    title: 'Dua Before Sleeping (سوتے وقت کی دعا)',
    subtitle: 'Sunnah supplication to recite every night before closing your eyes',
    arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amootu wa ahya.',
    translation: 'In Your name, O Allah, I die and I live.',
    reference: 'Sahih al-Bukhari 6324',
    virtueOrContext: 'The Prophet (ﷺ) taught us to dust our bed thrice, lie on our right side, and recite this Dua for peaceful divine protection throughout the night.',
    tags: ['Daily Duas', 'Bedtime', 'Kids Routine', 'Protection']
  },
  {
    id: 'res-dua-waking-up',
    category: 'duas',
    title: 'Dua Upon Waking Up (نیند سے بیدار ہونے کی دعا)',
    subtitle: 'Welcoming the new morning with gratitude and praise to Allah',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushoor.",
    translation: 'All praise is due to Allah, who gave us life after giving us death (sleep), and unto Him is the resurrection.',
    reference: 'Sahih al-Bukhari 6312',
    virtueOrContext: 'Starting the morning with gratitude clears the mind and fills the heart with barakah and energy for Fajr prayer and school learning.',
    tags: ['Daily Duas', 'Morning', 'Gratitude', 'Kids Routine']
  },
  {
    id: 'res-dua-before-eating',
    category: 'duas',
    title: 'Dua Before Eating (کھانا شروع کرنے کی دعا)',
    subtitle: 'Sunnah blessing before tasting food or drink',
    arabicText: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    transliteration: "Bismillahi wa 'ala barakatillah.",
    translation: 'In the name of Allah and with the blessings of Allah (I begin).',
    reference: 'Al-Mustadrak al-Hakim / Abu Dawood',
    virtueOrContext: 'Forgot to recite before eating? The Prophet (ﷺ) taught: say "Bismillahi awwalahu wa akhirahu" (بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ) — in the name of Allah at its beginning and end!',
    tags: ['Daily Duas', 'Mealtime', 'Sunnah', 'Kids Habit']
  },
  {
    id: 'res-dua-after-eating',
    category: 'duas',
    title: 'Dua After Eating (کھانے کے بعد کی دعا)',
    subtitle: 'Thanking Allah for feeding, hydrating, and blessing us with Islam',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    transliteration: "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimeen.",
    translation: 'All praise belongs to Allah, who has fed us, given us drink, and made us Muslims.',
    reference: 'Sunan Abi Dawood 3850, Jami` at-Tirmidhi 3457',
    virtueOrContext: 'A beautiful reminder that our meals and water are gifts from Allah, keeping a Muslim humble and appreciative.',
    tags: ['Daily Duas', 'Mealtime', 'Gratitude']
  },
  {
    id: 'res-dua-for-parents',
    category: 'duas',
    title: 'Dua for Parents (والدین کے لیے دعا)',
    subtitle: 'Divine Quranic prayer for mothers and fathers',
    arabicText: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbi-rhamhuma kama rabbayani sagheera.',
    translation: 'My Lord! Bestow on them Your mercy as they raised me when I was small.',
    reference: 'Surah Al-Isra [17:24]',
    virtueOrContext: 'Allah ordered us in the Holy Quran to recite this tender supplication for our parents every day, in every prayer, honoring their sacrifices.',
    tags: ['Quran Duas', 'Parents', 'Family', 'Kids Duty']
  },
  {
    id: 'res-dua-seeking-knowledge',
    category: 'duas',
    title: 'Dua for Increasing Knowledge (علم میں اضافے کی دعا)',
    subtitle: 'The best supplication for students before studying or reciting Quran',
    arabicText: 'رَّبِّ زِدْنِي عِلْمًا',
    transliteration: "Rabbi zidni 'ilma.",
    translation: 'My Lord! Increase me in knowledge.',
    reference: 'Surah Taha [20:114]',
    virtueOrContext: 'Taught directly by Allah to Prophet Muhammad (ﷺ). Recite this 3 times before every Quran lesson, homework, or exam for clarity and sharp memory.',
    tags: ['Quran Duas', 'Knowledge', 'Study Aid', 'Kids Favorite']
  },
  {
    id: 'res-dua-leaving-home',
    category: 'duas',
    title: 'Dua When Leaving the House (گھر سے نکلتے وقت کی دعا)',
    subtitle: 'Angelic protection from all harm, accidents, and misguidance',
    arabicText: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: "Bismillahi tawakkaltu 'alallahi, la hawla wa la quwwata illa billah.",
    translation: 'In the name of Allah, I place my trust in Allah; there is no might nor power except with Allah.',
    reference: 'Sunan Abi Dawood 5095, at-Tirmidhi 3426',
    virtueOrContext: 'When you say this, angels announce: "You are guided, defended, and protected," and Shaytan steps away from you.',
    tags: ['Daily Duas', 'Safety', 'Travel', 'Angels']
  },
  {
    id: 'res-dua-entering-home',
    category: 'duas',
    title: 'Dua When Entering the House (گھر میں داخل ہونے کی دعا)',
    subtitle: 'Bringing peace and angels into your family sanctuary',
    arabicText: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',
    transliteration: "Bismillahi walajna, wa bismillahi kharajna, wa 'ala Rabbina tawakkalna.",
    translation: 'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.',
    reference: 'Sunan Abi Dawood 5096',
    virtueOrContext: 'After reciting this Dua, say "Assalamu Alaikum" to your family members, spreading warmth and safety.',
    tags: ['Daily Duas', 'Home', 'Family Peace']
  },
  {
    id: 'res-dua-entering-masjid',
    category: 'duas',
    title: 'Dua Entering & Leaving the Mosque (مسجد میں داخلے اور نکلنے کی دعا)',
    subtitle: 'Entering with the right foot and opening gates of divine mercy',
    arabicText: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration: 'Allahumma-ftah li abwaba rahmatik.',
    translation: 'O Allah, open for me the gates of Your mercy. (When leaving say: Allahumma inni as-aluka min fadlik - O Allah, I ask of Your bounty).',
    reference: 'Sahih Muslim 713',
    virtueOrContext: 'Step inside with the right foot first reciting this Dua. Step out with the left foot when leaving.',
    tags: ['Masjid', 'Daily Duas', 'Sunnah Etiquette']
  },
  {
    id: 'res-dua-morning-evening',
    category: 'duas',
    title: 'Sayyid al-Istighfar (سید الاستغفار - Master of Forgiveness)',
    subtitle: 'The supreme supplication for forgiveness and guaranteed entry to Jannah',
    arabicText: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: "Allahumma Anta Rabbi la ilaha illa Ant, khalaqtani wa ana 'abduk, wa ana 'ala 'ahdika wa wa'dika ma-stata't, a'udhu bika min sharri ma sana't, abu'u laka bi-ni'matika 'alayya, wa abu'u bi-dhambi faghfir li, fa-innahu la yaghfiru-dh-dhunuba illa Ant.",
    translation: 'O Allah! You are my Lord; none has the right to be worshipped but You. You created me and I am Your servant, and I remain upon Your covenant and promise as much as I am able. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me, and I acknowledge my sin, so forgive me, for none can forgive sins except You.',
    reference: 'Sahih al-Bukhari 6306',
    virtueOrContext: 'Whoever recites it in the morning with conviction and dies that day enters Paradise; and whoever recites it at night and dies enters Paradise.',
    tags: ['Forgiveness', 'Morning & Evening', 'Jannah']
  },

  // ==========================================
  // 2. SALAH GUIDE & PRAYER (نماز کا طریقہ اور کلمات)
  // ==========================================
  {
    id: 'res-salah-thana',
    category: 'salah',
    title: 'Sana / Thana (ثناء - Opening Praise in Salah)',
    subtitle: 'The first recitation after Takbeer Tahreemah with hands folded',
    arabicText: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ',
    transliteration: "Subhanaka Allahumma wa bi-hamdika, wa tabaraka-smuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
    translation: 'Glory be to You, O Allah, and all praise. Blessed is Your name, exalted is Your majesty, and there is no deity besides You.',
    reference: 'Sunan Abi Dawood 776, at-Tirmidhi 242',
    virtueOrContext: 'Recited quietly after saying "Allahu Akbar" at the start of prayer. It honors the absolute greatness and purity of Allah.',
    tags: ['Salah Steps', 'Prayer Words', 'Kids Salah Guide']
  },
  {
    id: 'res-salah-ruku-sujood',
    category: 'salah',
    title: 'Tasbeeh of Ruku & Sujood (رکوع اور سجدہ کے اذکار)',
    subtitle: 'Glorifying Allah in bowing (Ruku) and prostration (Sujood)',
    arabicText: 'رکوع: سُبْحَانَ رَبِّيَ الْعَظِيمِ  |  سجدہ: سُبْحَانَ رَبِّيَ الْأَعْلَى',
    transliteration: "Ruku: Subhana Rabbiyal-'Azeem (3x) | Sujood: Subhana Rabbiyal-A'la (3x).",
    translation: 'In Bowing: Glory be to my Lord, the Magnificent (3 times). In Prostration: Glory be to my Lord, the Most High (3 times).',
    reference: 'Sahih Muslim 772, Abu Dawood 869',
    virtueOrContext: 'When rising from Ruku say: "Sami\' Allaho liman hamidah" and "Rabbana wa lakal-hamd". The closest a servant ever is to Allah is during Sujood!',
    tags: ['Salah Steps', 'Ruku', 'Sujood', 'Core Prayer']
  },
  {
    id: 'res-salah-tashahhud',
    category: 'salah',
    title: 'At-Tahiyyat / Tashahhud (تشہد - التحیات)',
    subtitle: 'The blessed sitting supplication learned from the heavenly ascension',
    arabicText: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-saliheen. Ash-hadu alla ilaha illallahu wa ash-hadu anna Muhammadan 'abduhu wa rasooluh.",
    translation: 'All compliments, prayers, and pure words are due to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and messenger.',
    reference: 'Sahih al-Bukhari 831, Sahih Muslim 402',
    virtueOrContext: 'Recited in the sitting position (Qa`dah) in the second and final Rak`ah. Raise index finger during the Shahadah statement.',
    tags: ['Salah Steps', 'Tashahhud', 'Mandatory Recitation']
  },
  {
    id: 'res-salah-durood-ibrahim',
    category: 'salah',
    title: 'Durood-e-Ibrahim (درودِ ابراہیمی)',
    subtitle: 'Sending blessings upon Prophet Muhammad (ﷺ) and Prophet Ibrahim (AS)',
    arabicText: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration: "Allahumma salli 'ala Muhammadin wa 'ala aali Muhammad, kama sallayta 'ala Ibrahima wa 'ala aali Ibrahim, innaka Hamidum-Majeed. Allahumma barik 'ala Muhammadin wa 'ala aali Muhammad, kama barakta 'ala Ibrahima wa 'ala aali Ibrahim, innaka Hamidum-Majeed.",
    translation: 'O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; indeed, You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; indeed, You are Praiseworthy and Glorious.',
    reference: 'Sahih al-Bukhari 3370',
    virtueOrContext: 'The greatest form of sending peace upon the beloved Messenger (ﷺ), recited in every prayer right before making final Duas and Salam.',
    tags: ['Salah Steps', 'Durood', 'Prophet Muhammad', 'Blessings']
  },
  {
    id: 'res-salah-wudu-steps',
    category: 'salah',
    title: '7 Steps of Wudu for Kids (وضو کا آسان طریقہ)',
    subtitle: 'Physical and spiritual purity before standing in the presence of Allah',
    arabicText: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration: "Ash-hadu alla ilaha illallahu wahdahu la shareeka lah, wa ash-hadu anna Muhammadan 'abduhu wa rasooluh.",
    translation: '1. Niyyah & Bismillah. 2. Wash hands to wrists (3x). 3. Rinse mouth (3x). 4. Inhale water into nostrils & blow out (3x). 5. Wash full face (3x). 6. Wash arms to elbows (3x, right first). 7. Wipe head (Masah) & ears (1x). 8. Wash feet up to ankles (3x, right first). Conclude with Shahadah.',
    reference: 'Sahih Muslim 234',
    virtueOrContext: 'Whoever performs Wudu thoroughly and recites the Shahadah afterwards, all eight gates of Paradise are opened for them to enter from whichever they wish!',
    tags: ['Wudu Guide', 'Purity', 'Kids Visual Steps']
  },

  // ==========================================
  // 3. RAMADAN & FASTING (رمضان المبارک اور روزے)
  // ==========================================
  {
    id: 'res-ramadan-suhoor-dua',
    category: 'ramadan',
    title: 'Dua for Starting the Fast / Suhoor (روزہ رکھنے کی نیت)',
    subtitle: 'Supplication recited before the crack of dawn at Suhoor / Sehri',
    arabicText: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    transliteration: 'Wa bi-sawmi ghadin nawaytu min shahri Ramadan.',
    translation: 'And I intend to keep the fast tomorrow for the blessed month of Ramadan.',
    reference: 'Traditional Niyyah / Fiqh of Fasting',
    virtueOrContext: 'Eat Suhoor even if it is just a sip of water or a date. The Prophet (ﷺ) said: "Take Suhoor, for indeed in Suhoor there is barakah (blessing)." (Bukhari)',
    tags: ['Ramadan', 'Suhoor', 'Niyyah', 'Fasting Guide']
  },
  {
    id: 'res-ramadan-iftar-dua',
    category: 'ramadan',
    title: 'Dua for Breaking the Fast / Iftar (افطار کے وقت کی دعا)',
    subtitle: 'Sunnah prayer when opening the fast at sunset with dates or water',
    arabicText: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ  |  اللَّهُمَّ إِنِّي لَكَ صُمْتُ وَعَلَىٰ رِزْقِكَ أَفْطَرْتُ',
    transliteration: "Dhahaba adh-dhama'u wabtallatil-'urooqu wa thabatal-ajru in sha Allah. (Also: Allahumma inni laka sumtu wa 'ala rizqika aftart).",
    translation: 'The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills. (O Allah, for You I have fasted, and with Your sustenance I have broken my fast).',
    reference: 'Sunan Abi Dawood 2357 (Authentic)',
    virtueOrContext: 'The moment of Iftar is one of the moments when supplications (Duas) are never rejected by Allah. Ask for your parents, family, and the Ummah!',
    tags: ['Ramadan', 'Iftar', 'Dates', 'Duas Accepted']
  },
  {
    id: 'res-ramadan-laylatul-qadr',
    category: 'ramadan',
    title: 'Dua for Laylat al-Qadr (شبِ قدر کی دعا)',
    subtitle: 'The blessed night worth more than 1,000 months of continuous worship',
    arabicText: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: "Allahumma innaka 'Afuwwun tuhibbul-'afwa fa'fu 'anni.",
    translation: 'O Allah, You are Most Forgiving, and You love to forgive, so forgive me.',
    reference: 'Jami` at-Tirmidhi 3513 (Authentic)',
    virtueOrContext: 'Aisha (RA) asked: "O Messenger of Allah, if I know which night is Laylat al-Qadr, what should I say?" He replied: Recite this exact Dua constantly.',
    tags: ['Ramadan', 'Laylatul Qadr', 'Forgiveness', 'Last 10 Nights']
  },
  {
    id: 'res-ramadan-kids-checklist',
    category: 'ramadan',
    title: "Kids Ramadan Super-Hero Deeds Checklist (بچوں کے نیک اعمال)",
    subtitle: 'Exciting daily spiritual milestones for young Muslims during the holy month',
    translation: '1. Fast half-day (Roza Kushai) or full day if old enough. 2. Recite 1 Surah or Juz daily with teacher. 3. Help mom and dad set the Iftar table. 4. Give coins from pocket money to charity box. 5. Smile and avoid arguing with siblings. 6. Attend Taraweeh prayer with parents.',
    virtueOrContext: 'Fasting in Ramadan builds Taqwa (mindfulness of Allah), patience, and deep compassion for poor and hungry people around the world.',
    tags: ['Kids Activities', 'Ramadan', 'Good Deeds', 'Family Fun']
  },

  // ==========================================
  // 4. ISLAMIC MANNERS & AKHLAQ (اسلامی آداب اور اخلاق)
  // ==========================================
  {
    id: 'res-manners-salam',
    category: 'manners',
    title: 'The Etiquette of Islamic Greeting (سلام کے آداب)',
    subtitle: 'How to spread peace, warmth, and love through the Sunnah greeting',
    arabicText: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
    transliteration: 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh.',
    translation: 'May the peace, mercy, and blessings of Allah be upon you. (Reply: Wa Alaikumus-Salam wa Rahmatullahi wa Barakatuh).',
    reference: 'Sahih al-Bukhari & Muslim',
    virtueOrContext: 'The Prophet (ﷺ) said: "You will not enter Paradise until you believe, and you will not believe until you love one another. Shall I guide you to something that brings love? Spread Salam among yourselves!" (Muslim)',
    tags: ['Manners', 'Salam', 'Sunnah', 'Kids Social Etiquette']
  },
  {
    id: 'res-manners-eating',
    category: 'manners',
    title: 'Sunnah Manners of Eating & Drinking (کھانے پینے کے سنت آداب)',
    subtitle: 'The golden Prophet advice to young Umar ibn Abi Salama (RA)',
    arabicText: 'يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
    transliteration: 'Ya ghulam, sammillah, wa kul bi-yameenik, wa kul mimma yaleek.',
    translation: '"O young boy! Say Bismillah, eat with your right hand, and eat from what is directly in front of you."',
    reference: 'Sahih al-Bukhari 5376',
    virtueOrContext: 'Kids Manners Checklist: 1. Wash hands before eating. 2. Sit down comfortably. 3. Do not blow hot breath into food. 4. Drink water in three sips. 5. Praise Allah after finishing.',
    tags: ['Manners', 'Eating Sunnah', 'Kids Habit', 'Right Hand']
  },
  {
    id: 'res-manners-parents-respect',
    category: 'manners',
    title: 'Respect and Kindness to Parents (والدین کی اطاعت اور ادب)',
    subtitle: 'The most beloved deed to Allah after timely prayer',
    arabicText: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
    transliteration: "Wa qada Rabbuka alla ta'budoo illa iyyahu wa bil-walidayni ihsana.",
    translation: 'And your Lord has decreed that you worship not except Him, and to parents, good treatment.',
    reference: 'Surah Al-Isra [17:23]',
    virtueOrContext: 'Never say "Uff" to them, do not raise your voice above theirs, kiss their hands with love, and listen when they guide you.',
    tags: ['Manners', 'Parents', 'Character', 'High Status']
  },
  {
    id: 'res-manners-truthfulness',
    category: 'manners',
    title: 'Truthfulness and Honesty (سچائی اور دیانت داری)',
    subtitle: 'Why a truthful Muslim is always protected and respected',
    arabicText: 'عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
    transliteration: "Alaykum bis-sidq, fa-innas-sidqa yahdee ilal-birr, wa innal-birra yahdee ilal-Jannah.",
    translation: 'Hold fast to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.',
    reference: 'Sahih al-Bukhari 6094, Muslim 2607',
    virtueOrContext: 'Even when making a mistake, tell the truth bravely! Allah blesses those who speak truthfully, just as our Prophet was known as "As-Sadiq" (The Truthful).',
    tags: ['Manners', 'Honesty', 'Truth', 'Integrity']
  },
  {
    id: 'res-manners-cleanliness',
    category: 'manners',
    title: 'Cleanliness is Half of Faith (صفائی نصف ایمان ہے)',
    subtitle: 'Taking care of your teeth, clothes, body, and bedroom',
    arabicText: 'الطَّهُورُ شَطْرُ الإِيمَانِ',
    transliteration: 'At-tahooru shatrul-eeman.',
    translation: 'Cleanliness and purity is half of faith.',
    reference: 'Sahih Muslim 223',
    virtueOrContext: 'Brush your teeth (Miswak or toothbrush), clip nails on Friday, wear clean tidy clothes, and keep your study desk organized.',
    tags: ['Cleanliness', 'Hygiene', 'Daily Habit', 'Taharah']
  },

  // ==========================================
  // 5. SEERAH STORIES FOR KIDS (سیرت النبی ﷺ کے سچے واقعات)
  // ==========================================
  {
    id: 'res-seerah-al-ameen',
    category: 'seerah',
    title: 'The Young Man Called "Al-Ameen" (The Trustworthy)',
    subtitle: 'How Prophet Muhammad (ﷺ) earned the universal trust of Makkah before prophethood',
    translation: 'Even as a young boy and merchant in Makkah, Muhammad (ﷺ) never lied, cheated, or broke a promise. The people of Makkah — even those who worshipped idols — would entrust him with their most precious jewelry and trade because they knew he was "As-Sadiq" (The Truthful) and "Al-Ameen" (The Trustworthy). Lesson for kids: When you are honest and reliable, everyone trusts and loves you.',
    virtueOrContext: 'When the Ka`bah was rebuilt and tribal chiefs argued over who would place the Black Stone, they chose young Muhammad (ﷺ) as the arbitrator because of his wisdom and fairness.',
    tags: ['Seerah', 'Al-Ameen', 'Honesty', 'Role Model']
  },
  {
    id: 'res-seerah-cave-hira',
    category: 'seerah',
    title: 'The First Revelation in Cave Hira: "Iqra!" (پہلی وحی - غارِ حرا)',
    subtitle: 'The historic night on Mount Noor when the Quran was first sent down',
    arabicText: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    transliteration: 'Iqra bi-smi Rabbikal-ladhi khalaq.',
    translation: 'Recite in the name of your Lord who created! He created man from a clinging clot. Recite, and your Lord is the most Generous, who taught by the pen, taught man that which he knew not.',
    reference: 'Surah Al-Alaq [96:1-5]',
    virtueOrContext: 'In Ramadan on the blessed Night of Decree, Angel Jibreel visited the Prophet (ﷺ) in the quiet mountain cave with the first five verses, initiating the greatest guidance for all humanity.',
    tags: ['Seerah', 'Revelation', 'Iqra', 'Cave Hira', 'Quran Beginning']
  },
  {
    id: 'res-seerah-mercy-to-children',
    category: 'seerah',
    title: 'The Prophet’s Gentle Mercy to Children (بچوں پر شفقت و رحمت)',
    subtitle: 'Inspiring stories of how the Messenger of Allah (ﷺ) loved and played with kids',
    translation: 'Prophet Muhammad (ﷺ) loved children dearly. Whenever he saw kids playing in the streets of Madinah, he would greet them first with a warm smile and pat their heads. When his grandson Hasan jumped on his back while he was in prostration (Sujood) during prayer, the Prophet lengthened his Sujood so the little child could enjoy the moment safely. He taught: "He is not one of us who does not show mercy to our young ones."',
    virtueOrContext: 'Once a bedouin man saw the Prophet kissing his grandson and remarked: "I have 10 children and have never kissed any of them!" The Prophet replied: "Whoever does not show mercy will not be shown mercy."',
    tags: ['Seerah', 'Kids Love', 'Kindness', 'Gentleness']
  },
  {
    id: 'res-seerah-isra-miraj',
    category: 'seerah',
    title: 'The Miraculous Night Journey & Ascension (معراج النبی ﷺ)',
    subtitle: 'Traveling from Makkah to Jerusalem and ascending through the seven heavens',
    translation: 'On a miraculous night, Angel Jibreel brought the heavenly creature Buraq. The Prophet (ﷺ) traveled from Masjid al-Haram in Makkah to Masjid al-Aqsa in Jerusalem, leading all previous prophets in prayer. Then he ascended through the heavens, meeting Prophet Adam, Isa, Musa, and Ibrahim (AS), reaching Sidrat al-Muntaha where Allah bestowed the magnificent gift of the 5 Daily Prayers (Salah) upon the Muslim Ummah.',
    virtueOrContext: 'Every time we pray Salah today, we are connecting with that sacred heavenly gift brought back by the Prophet (ﷺ) from above the seven heavens.',
    tags: ['Seerah', 'Miracles', 'Salah Origin', 'Isra & Miraj']
  },

  // ==========================================
  // 6. HADITH GEMS FOR KIDS (حدیث نبوی ﷺ)
  // ==========================================
  {
    id: 'res-hadith-best-quran',
    category: 'hadith',
    title: 'The Best of People Learn and Teach the Quran',
    subtitle: 'The foundational motto and inspiring soul of Al Hadi Quran Academy',
    arabicText: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    transliteration: "Khayrukum man ta'allamal-Qur'ana wa 'allamahu.",
    translation: 'The best among you are those who learn the Quran and teach it to others.',
    reference: 'Sahih al-Bukhari 5027',
    virtueOrContext: 'Every letter you recite earns 10 rewards. When you master a Surah and help your friend or sibling read it, you both earn unending blessings.',
    tags: ['Hadith', 'Quran Excellence', 'Learning', 'Tutors']
  },
  {
    id: 'res-hadith-smile-charity',
    category: 'hadith',
    title: 'Smiling is an Act of Charity (مسکرانا بھی صدقہ ہے)',
    subtitle: 'Making people happy costs nothing and earns continuous reward from Allah',
    arabicText: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    transliteration: "Tabassumuka fee wajhi akheeka laka sadaqah.",
    translation: 'Your smile for your brother or sister is an act of charity (Sadaqah).',
    reference: 'Jami` at-Tirmidhi 1956',
    virtueOrContext: 'You do not need money to give charity! A cheerful face, a kind word, and helping an elderly person cross the street are all beloved Sadaqah in Islam.',
    tags: ['Hadith', 'Smiling', 'Sadaqah', 'Friendship']
  },
  {
    id: 'res-hadith-actions-intentions',
    category: 'hadith',
    title: 'Actions are Judged by Intentions (اعمال کا دارومدار نیتوں پر ہے)',
    subtitle: 'The famous golden rule: Sincerity transforms simple study into worship',
    arabicText: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    transliteration: "Innamal-a'maalu bin-niyyaat, wa innama li-kulli-mri'in ma nawa.",
    translation: 'Actions are judged solely by intentions, and every person will get what he intended.',
    reference: 'Sahih al-Bukhari 1, Sahih Muslim 1907',
    virtueOrContext: 'When you sit for your online Quran class, intend in your heart: "O Allah, I am learning this to please You and recite Your words beautifully." That intention multiplies your rewards!',
    tags: ['Hadith', 'Niyyah', 'Sincerity', 'Pure Heart']
  },
  {
    id: 'res-hadith-cleanliness-faith',
    category: 'hadith',
    title: 'Cleanliness is Half of Faith (صفائی نصف ایمان ہے)',
    subtitle: 'Why making Wudu, brushing teeth, and keeping tidy is beloved to Allah',
    arabicText: 'الطُّهُورُ شَطْرُ الإِيمَانِ',
    transliteration: 'At-tuhooru shatrul-eeman.',
    translation: 'Purity and cleanliness are half of faith.',
    reference: 'Sahih Muslim 223',
    virtueOrContext: 'Allah loves when boys and girls keep their clothes clean, wash hands before eating, and maintain fresh breath for Quran recitation.',
    tags: ['Hadith', 'Cleanliness', 'Wudu', 'Kids Habit']
  },
  {
    id: 'res-hadith-brotherhood-love',
    category: 'hadith',
    title: 'Loving for Others What You Love for Yourself',
    subtitle: 'The golden rule of Islamic kindness, sharing toys, and friendship',
    arabicText: 'لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    transliteration: "La yu'minu ahadukum hatta yuhibba li-akheehi ma yuhibbu li-nafsih.",
    translation: 'None of you truly believes until he loves for his brother (or sister) what he loves for himself.',
    reference: 'Sahih al-Bukhari 13, Sahih Muslim 45',
    virtueOrContext: 'Whenever you want to play with the best toy or get the biggest treat, share with your siblings or friends first! That is the mark of a true believer.',
    tags: ['Hadith', 'Friendship', 'Sharing', 'Character']
  },
  {
    id: 'res-hadith-speak-good',
    category: 'hadith',
    title: 'Speak Good or Remain Silent (اچھی بات کہو یا خاموش رہو)',
    subtitle: 'Protecting your tongue from hurtful words, teasing, or anger',
    arabicText: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    transliteration: "Man kana yu'minu billahi wal-yawmil-akhiri fal-yaqul khayran aw li-yasmut.",
    translation: 'Whoever believes in Allah and the Last Day, let him speak good or remain silent.',
    reference: 'Sahih al-Bukhari 6018, Sahih Muslim 47',
    virtueOrContext: 'Before saying anything, ask yourself: Is it true? Is it kind? If not, smile and stay quiet. Words of encouragement and Quran dhikr are the best speech!',
    tags: ['Hadith', 'Good Manners', 'Speech', 'Politeness']
  },
  {
    id: 'res-salah-wudu-steps',
    category: 'salah',
    title: 'Step-by-Step Wudu Guide for Young Muslims (وضو کا آسان طریقہ)',
    subtitle: 'The 7 joyful steps to purify yourself before standing before Allah',
    arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ',
    transliteration: "Bismillah -> Wash hands 3x -> Rinse mouth 3x -> Sniff water into nose 3x -> Wash face 3x -> Wash arms to elbows 3x -> Wipe head & ears 1x -> Wash feet to ankles 3x.",
    translation: 'Begin with Bismillah, wash your hands, rinse mouth & nose, wash your whole face, wash forearms to elbows, gently wipe your head and ears, and wash both feet up to the ankles.',
    reference: 'Surah Al-Ma’idah [5:6] & Sunnah Sahihah',
    virtueOrContext: 'Did you know? When water droplets fall from your face and hands during Wudu, small mistakes wash away with the water, making you shine with Noor on the Day of Judgment!',
    tags: ['Salah', 'Wudu', 'Step by Step', 'Kids Ritual']
  },
  {
    id: 'res-seerah-kindness-to-children',
    category: 'seerah',
    title: 'The Prophet (ﷺ) Playing with Children in the Mosque',
    subtitle: 'How the Messenger of Allah carried his grandchildren on his shoulders',
    arabicText: 'إِنَّ ابْنِي هَذَا سَيِّدٌ وَلَعَلَّ اللَّهَ أَنْ يُصْلِحَ بِهِ بَيْنَ فِئَتَيْنِ',
    transliteration: 'The Prophet (ﷺ) would prolong his prostration (Sajdah) because his young grandson Hasan climbed upon his back.',
    translation: 'The Prophet Muhammad (ﷺ) was the gentlest and most playful with young children. He would give them sweet fruit, smile warmly, and hug them tightly.',
    reference: 'Sahih al-Bukhari 2704, Sunan an-Nasa’i 1141',
    virtueOrContext: 'Islam teaches teachers and parents to treat boys and girls with endless mercy, patience, and joyful encouragement during learning.',
    tags: ['Seerah', 'Prophet Life', 'Children in Islam', 'Mercy']
  },
  {
    id: 'res-ramadan-kids-fasting',
    category: 'ramadan',
    title: 'How Kids Can Celebrate Ramadan & Mini-Fasting (بچوں کا روزہ)',
    subtitle: 'Little birds fasting (Chidiya Roza), Suhoor waking, and helping at Iftar',
    arabicText: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ',
    transliteration: "Shahru Ramadanal-ladhee unzila feehil-Qur'anu hudan lin-nas.",
    translation: 'The month of Ramadan in which the Quran was revealed as guidance for mankind.',
    reference: 'Surah Al-Baqarah [2:185]',
    virtueOrContext: 'Young children can practice half-day fasting, help set the dates and water on the Iftar table, read 1 page of Quran daily, and put coins in the Sadaqah box every evening!',
    tags: ['Ramadan', 'Fasting', 'Kids Celebration', 'Iftar']
  },

  // ==========================================
  // 7. QURAN STUDIES & ESSENTIAL SURAHS (قرآن مجید کی سورتیں)
  // ==========================================
  {
    id: 'res-quran-ayat-al-kursi',
    category: 'quran',
    title: 'Ayat al-Kursi (آیۃ الکرسی - The Verse of the Throne)',
    subtitle: 'The greatest single verse in the entire Holy Quran (Surah Al-Baqarah 2:255)',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhitoona bi-shay'im-min 'ilmihi illa bi-ma sha'a. Wasi'a kursiyyuhus-samawati wal-ard, wa la ya'ooduhu hifzuhuma, wa Huwal-'Aliyyul-'Azeem.",
    translation: 'Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    reference: 'Surah Al-Baqarah [2:255]',
    virtueOrContext: 'Reciting Ayat al-Kursi after every Fard prayer and before going to sleep appoints a guardian angel over you until the morning.',
    tags: ['Ayat al-Kursi', 'Protection', 'Surah Al-Baqarah', 'Night Shield']
  },
  {
    id: 'res-quran-four-quls',
    category: 'quran',
    title: 'The 4 Quls for Daily Protection (چار قل شریف)',
    subtitle: 'Surah Al-Ikhlas, Al-Falaq, An-Nas, and Al-Kafirun for night security',
    arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ (الإخلاص) | قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (الفلق) | قُلْ أَعُوذُ بِرَبِّ النَّاسِ (الناس) | قُلْ يَا أَيُّهَا الْكَافِرُونَ (الكافرون)',
    transliteration: 'Surah Al-Ikhlas (112), Surah Al-Falaq (113), Surah An-Nas (114), Surah Al-Kafirun (109).',
    translation: 'Say: He is Allah, the One! (Ikhlas - equals 1/3 of Quran). Say: I seek refuge with the Lord of the daybreak from the evil of created things (Falaq). Say: I seek refuge with the Lord of mankind (Nas). Say: O disbelievers, I do not worship what you worship (Kafirun).',
    reference: 'Holy Quran (Surahs 109, 112, 113, 114)',
    virtueOrContext: 'The Prophet (ﷺ) would cup his hands, recite the 3 Quls (Ikhlas, Falaq, Nas), blow gently into his palms, and wipe over his entire body before sleeping.',
    tags: ['4 Quls', 'Protection', 'Bedtime Sunnah', 'Kids Memorization']
  }
];
