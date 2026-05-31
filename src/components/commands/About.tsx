import {
  AboutWrapper,
  HighlightAlt,
  HighlightSpan,
} from "../styles/About.styled";
import { profile } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const aboutLines: TypedOutputLine[] = [
  {
    content: (
      <>
        Hi, my name is <HighlightSpan>{profile.name}</HighlightSpan>.
      </>
    ),
    text: `Hi, my name is ${profile.name}.`,
  },
  {
    content: <HighlightAlt>{profile.aboutGreeting}</HighlightAlt>,
    text: profile.aboutGreeting,
  },
  ...profile.about.map(item => ({ content: item, text: item })),
];

const About: React.FC = () => {
  return (
    <AboutWrapper data-testid="about">
      <TypedOutput lines={aboutLines} />
    </AboutWrapper>
  );
};

export default About;
