import { Teacher } from '../types';

export const TEACHERS_DATA: Teacher[] = [
  {
    id: 'ubaid-ullah',
    name: 'Ubaid Ullah',
    badge: 'CERTIFIED QURAN EDUCATOR',
    role: 'Founder & CEO | Certified Tajweed Tutor | Islamic Scholar',
    photoUrl: '/assets/ubaid-ullah.webp',
    specialization: [
      'Tajweed & Quran Recitation',
      'Quran Teaching',
      'Islamic Studies',
      'English Linguistics & IT Support'
    ],
    experience: 'Certified Quran Educator',
    languages: ['English', 'Urdu', 'Arabic'],
    shortBio: 'Founder & CEO of Al Hadi Quran Academy, a certified Tajweed tutor and Islamic scholar dedicated to authentic Quran education.',
    fullBio: 'Ubaid Ullah is the Founder & CEO of Al Hadi Quran Academy. He is a certified Tajweed tutor and Islamic scholar, an English Linguistics graduate, and an experienced Quran teacher. He also has IT support and technical expertise, helping the academy deliver a reliable modern online learning experience.',
    education: [
      'Certified Tajweed Tutor',
      'Islamic Scholar',
      'English Linguistics Graduate'
    ],
    highlights: [
      'Founder & CEO of Al Hadi Quran Academy',
      'Certified Tajweed Tutor',
      'Quran Authentic Teacher',
      'IT Support & Technical Expertise'
    ]
  },
  {
    id: 'mufti-abdul-basit',
    name: 'Mufti Abdul Basit',
    badge: 'ISLAMIC SCHOLAR & QURAN TEACHER',
    role: 'Mufti | Islamic Scholar & Quran Teacher',
    photoUrl: '/assets/mufti-abdul-basit.webp',
    specialization: [
      'Quran Reading & Tajweed',
      'Islamic Studies',
      'Quran Teaching'
    ],
    experience: 'Islamic Scholar & Quran Teacher',
    languages: ['Urdu', 'Arabic', 'English'],
    shortBio: 'Mufti Abdul Basit is an Islamic scholar and Quran teacher at Al Hadi Quran Academy.',
    fullBio: 'Mufti Abdul Basit teaches Quran and Islamic studies with a focus on clear recitation and sound Islamic learning.',
    education: [
      'Islamic Scholar',
      'Mufti'
    ],
    highlights: [
      'Islamic Scholar',
      'Quran Teacher',
      'Quran & Islamic Studies'
    ]
  },
  {
    id: 'qazi-sufian',
    name: 'Qazi Sufian',
    badge: 'QURAN TEACHER',
    role: 'Quran Teacher & Islamic Educator',
    photoUrl: '/assets/qazi-sufian.webp',
    specialization: [
      'Quran Reading',
      'Tajweed',
      'Islamic Studies'
    ],
    experience: 'Quran Teacher',
    languages: ['Urdu', 'Arabic', 'English'],
    shortBio: 'Qazi Sufian is a Quran teacher and Islamic educator at Al Hadi Quran Academy.',
    fullBio: 'Qazi Sufian teaches Quran and Islamic studies in a structured and student-friendly learning environment.',
    education: [
      'Quran Teacher',
      'Islamic Education'
    ],
    highlights: [
      'Quran Teacher',
      'Tajweed Support',
      'Islamic Education'
    ]
  }
];

export const getTeacherPhoto = (_teacherId: string, defaultUrl: string): string => {
  return defaultUrl;
};

export const setTeacherPhoto = (_teacherId: string, _dataUrl: string): void => {
  // Photos are permanently fixed and unchanged
};

