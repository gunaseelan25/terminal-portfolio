import { useContext, useEffect } from "react";
import _ from "lodash";
import { profile } from "../../data/portfolio";
import { termContext } from "../Terminal";
import { Wrapper } from "../styles/Output.styled";
import TypedOutput from "../TypedOutput";

const Home: React.FC = () => {
  const { history, index, rerender } = useContext(termContext);
  const currentInput = history[0] ?? "";

  useEffect(() => {
    const currentCommand = _.split(currentInput, " ");
    if (index === 0 && rerender && currentCommand[0] === "home") {
      window.open(profile.homeUrl, "_blank");
    }
  }, [currentInput, index, rerender]);

  const message = `Redirecting to ${profile.homeUrl}`;

  return (
    <Wrapper>
      <TypedOutput lines={[{ content: message, text: message }]} />
    </Wrapper>
  );
};

export default Home;
