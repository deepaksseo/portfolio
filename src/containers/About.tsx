'use client';
import { aboutSection } from '@/lib/content/about';
import { author } from '@/lib/content/portfolio';
import { getId } from '@/lib/utils/helper';

import { AuthorImage, Link, ListItem, Wrapper } from '@/components';

import { getSectionAnimation } from '@/styles/animations';

import { useEffect, useState } from 'react';

const About = () => {
  const { title, img, list } = aboutSection;
  // To avoid hydration error
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  return domLoaded ? (
    <Wrapper id="about" {...getSectionAnimation}>
      <h2 className="heading-secondary">{title}</h2>
      <main className="flex flex-col items-center gap-16 lg:items-start lg:flex-row">
        <div className="space-y-4 lg:w-3/5">
          <p>
            Hello! I’m Deepak S{' '}., an SEO Analyst from Chennai with a focus on delivering measurable results and driving organic growth
            <Link
              href=""
              target="_blank"
              className="text-accent"
            >
              .
            </Link>
            .<br /> With 4 years of experience in both digital and traditional marketing, I have a well-rounded perspective that blends data-driven strategy with real-world client needs. My expertise spans keyword research, SEO audits, technical optimization, and backlink building.
          </p>
          <p>
            I've worked with top pharmaceutical brands and leading tech firms to improve search rankings and content performance. My career began at Iyanar Infotech Pvt Ltd, followed by on-ground marketing roles at Micro Labs and Lupin Limited{' '}, which helped me develop strong communication skills and a deep understanding of business goals 
            <Link
              href=""
              target="_blank"
              className="text-accent"
            >
              .
            </Link>
            .
          </p>
          <p>
            Currently, I'm helping brands like yours improve their digital presence and find new ways to connect with their audience.
          </p>

          {list && (
            <>
              <p>{list.title}</p>
              <ul className="grid w-2/3 grid-cols-2 gap-1 text-sm">
                {list.items.map((item) => (
                  <ListItem key={getId()}>{item}</ListItem>
                ))}
              </ul>
            </>
          )}
        </div>
        <AuthorImage src={img} alt={author.name} />
      </main>
    </Wrapper>
  ) : (
    <></>
  );
};

export default About;
