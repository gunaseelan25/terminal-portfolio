import { Cmd, HelpWrapper } from "../styles/Help.styled";
import { commands } from "../../data/portfolio";
import { generateTabs } from "../../utils/funcs";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const shortcutArrowColumn = 21;

const getShortcutGap = (label: string) =>
  "\u00a0".repeat(Math.max(shortcutArrowColumn - label.length, 1));

const shortcutLines = [
  ["Tab or Ctrl + i", "autocomplete"],
  ["Esc", "clear input"],
  ["Up/Down Arrow", "navigate history"],
  ["Ctrl + l", "clear terminal"],
] as const;

const helpLines: TypedOutputLine[] = [
  ...commands.map(({ cmd, desc, tab }) => ({
    content: (
      <>
        <Cmd>{cmd}</Cmd>
        {generateTabs(tab)}- {desc}
      </>
    ),
    text: `${cmd} - ${desc}`,
  })),
  { content: "", spacer: true },
  ...shortcutLines.map(([label, desc]) => ({
    content: (
      <>
        {label}
        {getShortcutGap(label)}=&gt; {desc}
      </>
    ),
    text: `${label} => ${desc}`,
  })),
];

const Help: React.FC = () => {
  return (
    <HelpWrapper data-testid="help">
      <TypedOutput lines={helpLines} />
    </HelpWrapper>
  );
};

export default Help;
