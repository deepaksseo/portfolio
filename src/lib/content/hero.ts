import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Deepak S.',
  tagline: 'Helping Businesses Scale with Smart SEO.',
  description:
    "With a strong foundation in digital and traditional marketing, I specialize in SEO strategies that drive organic growth. I’ve worked with top pharmaceutical brands and tech firms, combining analytical skills and creativity to deliver results.",
  specialText: 'Currently available for freelance',
  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};
