import { Wrapper } from "../styles/Output.styled";
import TypedOutput from "../TypedOutput";

type Props = {
  children: string;
};

const GeneralOutput: React.FC<Props> = ({ children }) => (
  <Wrapper>
    <TypedOutput lines={[{ content: children, text: children }]} />
  </Wrapper>
);
export default GeneralOutput;
