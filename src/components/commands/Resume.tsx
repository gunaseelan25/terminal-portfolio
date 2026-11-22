import { useContext, useEffect } from "react";
import _ from "lodash";
import { profile } from "../../data/portfolio";
import { termContext } from "../Terminal";
import { Wrapper } from "../styles/Output.styled";
import TypedOutput from "../TypedOutput";

const Resume: React.FC = () => {
  const { history, index, rerender } = useContext(termContext);
  const currentInput = history[0] ?? "";

  useEffect(() => {
    const currentCommand = _.split(currentInput, " ");
    if (index === 0 && rerender && currentCommand[0] === "resume") {
      window.open(profile.resumeUrl, "_blank");
    }
  }, [currentInput, index, rerender]);

  const message = `Opening ${profile.resumeUrl}`;

  return (
    <Wrapper>
      <TypedOutput lines={[{ content: message, text: message }]} />
    </Wrapper>
  );
};

export default Resume;
