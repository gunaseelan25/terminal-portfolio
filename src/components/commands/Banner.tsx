import { profile } from "../../data/portfolio";
import { Cmd } from "../styles/Welcome.styled";
import { Wrapper } from "../styles/Output.styled";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const bannerLines: TypedOutputLine[] = [
  ...profile.ascii.map(line => ({
    content: line,
    text: line,
    preserve: true,
    tone: "ascii" as const,
  })),
  { content: "", spacer: true },
  {
    content: `Welcome to WebTerminal v${profile.version}`,
    text: `Welcome to WebTerminal v${profile.version}`,
  },
  { content: "----", text: "----" },
  {
    content: (
      <>
        Type `<Cmd>help</Cmd>` for commands, `<Cmd>repo</Cmd>` for source, or `
        <Cmd>theme</Cmd>` to cycle colors.
      </>
    ),
    text: "Type `help` for commands, `repo` for source, or `theme` to cycle colors.",
  },
];

const Banner: React.FC = () => {
  return (
    <Wrapper data-testid="banner">
      <TypedOutput lines={bannerLines} />
    </Wrapper>
  );
};

export default Banner;
