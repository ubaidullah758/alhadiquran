import React from 'react';
import { HomeHero } from '../components/home/HomeHero';
import { HomeWhyChoose } from '../components/home/HomeWhyChoose';
import { HomeCoursesPreview } from '../components/home/HomeCoursesPreview';
import { HomeTeachersPreview } from '../components/home/HomeTeachersPreview';
import { HomeFeesPreview } from '../components/home/HomeFeesPreview';
import { HomeKidsPreview } from '../components/home/HomeKidsPreview';
import { HomeResourcesPreview } from '../components/home/HomeResourcesPreview';
import { HomeQuizPreview } from '../components/home/HomeQuizPreview';
import { HomeTestimonialsPreview } from '../components/home/HomeTestimonialsPreview';
import { HomeAboutPreview } from '../components/home/HomeAboutPreview';
import { HomeCtaBanner } from '../components/home/HomeCtaBanner';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenTrial: (courseSlug?: string) => void;
  onStartQuiz: (categoryId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenTrial,
  onStartQuiz
}) => {
  return (
    <div className="min-h-screen">
      {/* 2. Hero Section */}
      <HomeHero onOpenTrial={() => onOpenTrial()} onNavigate={onNavigate} />

      {/* 3. Why Choose Al Hadi */}
      <HomeWhyChoose />

      {/* 4. Popular Courses Preview */}
      <HomeCoursesPreview onNavigate={onNavigate} onOpenTrial={onOpenTrial} />

      {/* 5. Teachers Preview */}
      <HomeTeachersPreview onNavigate={onNavigate} onOpenTrial={() => onOpenTrial()} />

      {/* 6. Fee Structure Preview */}
      <HomeFeesPreview onNavigate={onNavigate} onOpenTrial={() => onOpenTrial()} />

      {/* 7. Kids Zone Preview */}
      <HomeKidsPreview onNavigate={onNavigate} />

      {/* 8. Islamic Resources Preview */}
      <HomeResourcesPreview onNavigate={onNavigate} />

      {/* 9. Quiz Preview */}
      <HomeQuizPreview onNavigate={onNavigate} onStartQuiz={onStartQuiz} />

      {/* 10. Testimonials Preview */}
      <HomeTestimonialsPreview onNavigate={onNavigate} />

      {/* 11. About Al Hadi Preview */}
      <HomeAboutPreview onNavigate={onNavigate} onOpenTrial={() => onOpenTrial()} />

      {/* 12. Free Trial CTA */}
      <HomeCtaBanner onOpenTrial={() => onOpenTrial()} />
    </div>
  );
};
