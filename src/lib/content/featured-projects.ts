import { FeaturedProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "Recent Clients i've worked with",
  projects: [
    {
      id: getId(),
      name: 'Brandwise',
      description: 'A leading corporate event management company based in Chennai.',
      tasks:
        "I executed an Off-Page SEO strategy to solidify their industry authority, generating high-quality backlinks and guest posts that targeted corporate decision-makers and boosted their organic reach in the B2B sector.",
      url: 'https://brandwise.in/',
      img: 'https://i.postimg.cc/fbtTDwQ5/Brandwise-Image.png',
      tags: [
        'Off-Page SEO',
        'Guest Posting',
        'Backlink Building',
      ],
    },
    {
      id: getId(),
      name: 'Officeoye',
      description: 'A leading corporate gifting company based in Chennai.',
      tasks:
        'I implemented an Off-Page SEO campaign to enhance their brand visibility and drive new business leads. My work focused on acquiring high-authority backlinks and guest posts to position them as a top choice for corporate clients seeking gifting solutions.',
      url: 'https://www.officeoye.com/',
      img: 'https://i.postimg.cc/QNcPN1QB/officeoyee.png',
      tags: ['Off-Page SEO', 'Guest Posting', 'Backlink Building'],
    },
    {
      id: getId(),
      name: 'Zenzi Salon',
      description:
        'A Reputable Unisex Salon & Beauty Studio in Chennai.',
      tasks:
        'I specialized in building their local search presence, securing high-quality backlinks and guest post placements on regional platforms. The strategy was designed to improve local search rankings and drive new foot traffic to their salon.',
      url: 'https://zenzisalon.com/',
      img: 'https://i.postimg.cc/RVkgXdVF/Zenzi-Salon-Image.png',
      tags: ['Off-Page SEO', 'Guest Posting', 'Backlink Building'],
    },
    /*   {
      id: getId(),
      name: 'Integra',
      description: 'An AI-Powered Leads Generation Platform.',
      tasks:
        'I strategically planned project milestones, led a cross-functional team, established a design system, developed the website, and integrated Stripe payments with secure authentication.',
      url: 'https://www.integraleads.xyz/',
      img: 'https://user-images.githubusercontent.com/68834718/279476369-2f69466a-71db-4da0-9afd-04f8f0efb621.jpeg',
      tags: ['AI/ML', 'NextJs', 'TypeScript', 'TailwindCSS', 'Express'],
    }, */

    /*
    {
      id: getId(),
      name: 'Drafton',
      description: 'The AI-powered platform that simplifies proposal creation.',
      tasks:
        'I designed and developed the landing page and implemented the dashboard by creating a user interface and integrating APIs.',
      url: 'https://www.drafton.io/',
      img: 'https://i.postimg.cc/4N6dsGcm/Screenshot-2024-06-17-at-11-05-22-PM.png',
      tags: ['Open AI', 'NextJs', 'TypeScript', 'TailwindCSS', 'Prisma'],
    },*/
  ],
};

export default featuredProjectsSection;
