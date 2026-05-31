import { useContext, useEffect, useRef, useState } from "react";
import { themeContext } from "../../App";
import { termContext } from "../Terminal";
import { Cmd } from "../styles/Help.styled";
import { Wrapper } from "../styles/Output.styled";
import TypedOutput from "../TypedOutput";

const Theme: React.FC = () => {
  const { history, index, rerender } = useContext(termContext);
  const themeControl = useContext(themeContext);
  const hasCycled = useRef(false);
  const [nextThemeName, setNextThemeName] = useState(
    themeControl?.theme.displayName ?? "Cyberpunk"
  );
  const currentInput = history[0] ?? "";

  useEffect(() => {
    if (
      index === 0 &&
      rerender &&
      currentInput === "theme" &&
      !hasCycled.current
    ) {
      hasCycled.current = true;
      const nextTheme = themeControl?.cycleTheme();
      setNextThemeName(
        nextTheme?.displayName ?? themeControl?.theme.displayName ?? "Cyberpunk"
      );
    }
  }, [currentInput, index, rerender, themeControl]);

  return (
    <Wrapper data-testid="theme">
      <TypedOutput
        lines={[
          {
            content: (
              <>
                Theme switched to <Cmd>{nextThemeName}</Cmd>.
              </>
            ),
            text: `Theme switched to ${nextThemeName}.`,
          },
        ]}
      />
    </Wrapper>
  );
};

export default Theme;
