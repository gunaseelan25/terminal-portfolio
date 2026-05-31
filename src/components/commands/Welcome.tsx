import { Cmd, HeroContainer, Link } from "../styles/Welcome.styled";
import { profile } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const welcomeLines: TypedOutputLine[] = [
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
  { content: "", spacer: true },
  {
    content: (
      <>
        Type '<Cmd>help</Cmd>' for a list of all available commands.
      </>
    ),
    text: "Type 'help' for a list of all available commands.",
  },
  { content: "", spacer: true },
  {
    content: (
      <>
        Type '<Cmd>repo</Cmd>' to view the GitHub repository or click{" "}
        <Link href={profile.repoUrl}>here</Link>.
      </>
    ),
    text: "Type 'repo' to view the GitHub repository or click here.",
  },
];

const Welcome: React.FC = () => {
  return (
    <HeroContainer data-testid="welcome">
      <div className="info-section">
        <TypedOutput lines={welcomeLines} />
      </div>
    </HeroContainer>
  );
};

export default Welcome;
