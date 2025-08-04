import React from 'react';

import { Img } from '../Projects/ProjectsStyles';
import {
  Section,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents';
import Button from '../../styles/GlobalComponents/Button';
import { LeftSection } from './HeroStyles';

const Hero = (props) => (
  <Section row nopadding>
    <LeftSection>
      <SectionTitle main center>
        Welcome To <br />
        My Personal Portfolio
      </SectionTitle>
      <SectionText>
        The purpose of this portfolio is to present my self to the world and
        take my development skills to the next level.
      </SectionText>
      <Button
        onClick={() => {
          const link = document.createElement('a');
          link.href = '/Malek_Haddar_ENG.pdf';
          link.download = 'Malek_Haddar_ENG.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }}
      >
        Download My CV
      </Button>
    </LeftSection>
    {/* <LeftSection >
      <img src='/images/mypic.png' style={{ width: 'auto', height: '450px' }} />
    </LeftSection> */}
  </Section>
);

export default Hero;
