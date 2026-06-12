import { useContext, useEffect } from "react";
import { ProjectsIntro } from "../styles/Projects.styled";
import { Cmd, HelpWrapper, TerminalLink } from "../styles/Help.styled";
import { checkRedirect, isArgInvalid } from "../../utils/funcs";
import { termContext } from "../Terminal";
import Usage from "../Usage";
import { socialIds, socials } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const socialUrlColumn = 16;

const getSocialGap = (label: string) =>
  "\u00a0".repeat(Math.max(socialUrlColumn - label.length, 1));

const socialLines: TypedOutputLine[] = [
  {
    content: <ProjectsIntro>Contact and social links:</ProjectsIntro>,
    text: "Contact and social links:",
  },
  ...socials.map(({ id, title, url }) => {
    const label = `${id}. ${title}`;

    return {
      content: (
        <>
          <Cmd>{label}</Cmd>
          {getSocialGap(label)}-{" "}
          <TerminalLink
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={event => event.stopPropagation()}
          >
            {url}
          </TerminalLink>
        </>
      ),
      text: `${label} - ${url}`,
    };
  }),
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
      const socialId = Number(currentCommand[2]);

      socials.forEach(({ id, url }) => {
        id === socialId && window.open(url, "_blank");
      });
    }
  }, [currentInput, index, rerender]);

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
