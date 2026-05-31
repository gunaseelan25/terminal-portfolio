import { EduIntro, EduList } from "../styles/Education.styled";
import { Wrapper } from "../styles/Output.styled";
import { education } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const educationLines: TypedOutputLine[] = [
  {
    content: <EduIntro>Here is my education background!</EduIntro>,
    text: "Here is my education background!",
  },
  ...education.flatMap(({ title, desc }) => [
    {
      content: (
        <EduList>
          <div className="title">{title}</div>
        </EduList>
      ),
      text: title,
    },
    {
      content: (
        <EduList>
          <div className="desc">{desc}</div>
        </EduList>
      ),
      text: desc,
    },
  ]),
];

const Education: React.FC = () => {
  return (
    <Wrapper data-testid="education">
      <TypedOutput lines={educationLines} />
    </Wrapper>
  );
};

export default Education;
