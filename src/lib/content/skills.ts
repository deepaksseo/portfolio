import { SkillsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: [
    {
      id: getId(),
      title: 'Search Engine Optimization',
      // animation lottie file: https://lottiefiles.com/
      lottie: {
        light: '/lotties/frontend.json',
        dark: '/lotties/frontend-dark.json',
      },
      points: [
        'Developing and executing comprehensive SEO strategies focusing on On-Page, Off-Page, and Technical SEO to improve search engine rankings.',
        'Optimizing website content and structure for enhanced search engine visibility, leading to increased organic traffic and user engagement.',
        'Conducting in-depth technical SEO audits and resolving issues related to crawlability, site speed, and structured data to ensure search engine compliance.',
      ],
      softwareSkills: [
        // iconify icons: https://icon-sets.iconify.design/
        { name: 'Off-Page SEO', icon: 'mdi:link-variant-plus' },
        { name: 'On-Page SEO', icon: 'mdi:file-search-outline' },
        { name: 'Keyword Research', icon: 'mdi:text-search' },
        { name: 'Technical SEO', icon: 'mdi:tools' },
        {name: 'Google Analytics', icon: 'logos:google-analytics',},
        { name: 'Google Search Console', icon: 'simple-icons:googlesearchconsole' },
        //{ name: 'Ahrefs', icon: 'logos:ahrefs' },
        //{ name: 'SEMrush', icon: 'logos:semrush' },
        //{ name: 'Moz', icon: 'logos:moz' },
        //{ name: 'Yoast SEO', icon: 'logos:yoast' },
        //{ name: 'Rank Math', icon: 'logos:rankmath' },
        //{ name: 'redux', icon: 'logos:redux' },
        //{ name: 'database', icon: 'vscode-icons:file-type-sql' },
        //{ name: 'jest', icon: 'vscode-icons:file-type-jest' },
      ],
    },
    {
      id: getId(),
      title: 'Content Writing & Design',
      lottie: {
        light: '/lotties/designing.json',
        dark: '/lotties/designing-dark.json',
      },
      points: [
        'Crafting compelling and SEO-optimized content, including blog posts, website copy, and articles to engage your target audience.',
        'Designing eye-catching digital assets such as posters, banners, and logos using industry-standard tools like Canva, Photoshop, and Illustrator.',
        'Developing integrated content strategies that align written content and visual design to build a strong, cohesive brand identity.',
      ],
      softwareSkills: [
        //{ name: 'canva', icon: 'logos:canva' },
        { name: 'adobe illustrator', icon: 'logos:adobe-illustrator' },
        { name: 'adobe photoshop', icon: 'logos:adobe-photoshop' },
      ],
    },
  ],
};
