import { useContext, useEffect } from "react";
import { ProjectsIntro } from "../styles/Projects.styled";
import { Cmd, HelpWrapper } from "../styles/Help.styled";
import { checkRedirect, generateTabs, isArgInvalid } from "../../utils/funcs";
import { termContext } from "../Terminal";
import Usage from "../Usage";
import { socialIds, socials } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const socialLines: TypedOutputLine[] = [
  {
    content: <ProjectsIntro>Contact and social links:</ProjectsIntro>,
    text: "Contact and social links:",
  },
  ...socials.map(({ id, title, url, tab }) => ({
    content: (
      <>
        <Cmd>{`${id}. ${title}`}</Cmd>
        {generateTabs(tab)}- {url}
      </>
    ),
    text: `${id}. ${title} - ${url}`,
  })),
];

const Socials: React.FC = () => {
  const { arg, history, index, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentInput = history[0] ?? "";

  /* ===== check current command makes redirect ===== */
  useEffect(() => {
    const currentCommand = currentInput.trim().split(" ");
    if (
      index === 0 &&
      checkRedirect(rerender, currentCommand, "socials", socialIds)
    ) {
      socials.forEach(({ id, url }) => {
        id === parseInt(arg[1]) && window.open(url, "_blank");
      });
    }
  }, [arg, currentInput, index, rerender]);

  /* ===== check arg is valid ===== */
  const checkArg = () =>
    isArgInvalid(arg, "go", socialIds) ? <Usage cmd="socials" /> : null;

  return arg.length > 0 ? (
    checkArg()
  ) : (
    <HelpWrapper data-testid="socials">
      <TypedOutput lines={socialLines} />
      <Usage cmd="socials" marginY />
    </HelpWrapper>
  );
};

export default Socials;
