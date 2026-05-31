import { useContext, useEffect } from "react";
import _ from "lodash";
import { Wrapper } from "../styles/Output.styled";
import { termContext } from "../Terminal";
import { profile } from "../../data/portfolio";
import TypedOutput from "../TypedOutput";

const Email: React.FC = () => {
  const { history, index, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentInput = history[0] ?? "";

  useEffect(() => {
    const currentCommand = _.split(currentInput, " ");
    if (
      index === 0 &&
      rerender &&
      currentCommand[0] === "email" &&
      currentCommand.length <= 1
    ) {
      window.open(`mailto:${profile.email}`, "_self");
    }
  }, [currentInput, index, rerender]);

  return (
    <Wrapper>
      <TypedOutput lines={[{ content: profile.email, text: profile.email }]} />
    </Wrapper>
  );
};

export default Email;
