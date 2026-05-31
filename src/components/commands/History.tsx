import { useContext } from "react";
import { Wrapper } from "../styles/Output.styled";
import { termContext } from "../Terminal";
import TypedOutput from "../TypedOutput";

const History: React.FC = () => {
  const { history, index } = useContext(termContext);
  const currentHistory = history.slice(index).reverse();

  return (
    <Wrapper data-testid="history">
      <TypedOutput
        lines={currentHistory.map(cmd => ({ content: cmd, text: cmd }))}
      />
    </Wrapper>
  );
};

export default History;
