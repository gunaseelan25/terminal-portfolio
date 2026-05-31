import { useContext, useEffect } from "react";
import _ from "lodash";
import { themeContext } from "../../App";
import { Wrapper } from "../styles/Output.styled";
import { ThemeSpan, ThemesWrapper } from "../styles/Themes.styled";
import { checkThemeSwitch, isArgInvalid } from "../../utils/funcs";
import { termContext } from "../Terminal";
import theme from "../styles/themes";
import Usage from "../Usage";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const myThemes = _.keys(theme);

const Themes: React.FC = () => {
  const { arg, history, index, rerender } = useContext(termContext);

  const themeControl = useContext(themeContext);

  /* ===== get current command ===== */
  const currentInput = history[0] ?? "";
  /* ===== check current command makes redirect ===== */
  useEffect(() => {
    const commandArray = currentInput.trim().split(" ");
    if (index === 0 && checkThemeSwitch(rerender, commandArray, myThemes)) {
      themeControl?.switchTheme(theme[commandArray[2]]);
    }
  }, [currentInput, index, rerender, themeControl]);

  /* ===== check arg is valid ===== */
  const checkArg = () =>
    isArgInvalid(arg, "set", myThemes) ? <Usage cmd="themes" /> : null;

  const themeLines: TypedOutputLine[] = [
    {
      content: `Current theme: ${themeControl?.theme.displayName}`,
      text: `Current theme: ${themeControl?.theme.displayName}`,
    },
    {
      content: (
        <ThemesWrapper>
          {myThemes.map(myTheme => (
            <ThemeSpan key={myTheme}>{theme[myTheme].name}</ThemeSpan>
          ))}
        </ThemesWrapper>
      ),
      text: myThemes.join(" "),
    },
  ];

  return arg.length > 0 ? (
    checkArg()
  ) : (
    <Wrapper data-testid="themes">
      <TypedOutput lines={themeLines} />
      <Usage cmd="themes" marginY />
    </Wrapper>
  );
};

export default Themes;
