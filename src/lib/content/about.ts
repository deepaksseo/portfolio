import { AboutSectionType } from '@/lib/types/sections';

export const aboutSection: AboutSectionType = {
  title: 'about me',
  // Paragraphs need to be changed from `/containers/About.tsx`
  // Because it wasn't possible to insert anchor tags like this
  list: {
    title: 'Here are a few of the tools and areas I enjoy working with!',
    items: [
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Google Analytics',
      'Keyword Research',
      'SEMrush',
    ],
  },
  img: '/vatsal-singh.png',
};
