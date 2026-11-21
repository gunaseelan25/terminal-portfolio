import About from "./commands/About";
import Banner from "./commands/Banner";
import Clear from "./commands/Clear";
import Echo from "./commands/Echo";
import Education from "./commands/Education";
import Email from "./commands/Email";
import GeneralOutput from "./commands/GeneralOutput";
import Gui from "./commands/Gui";
import Help from "./commands/Help";
import Home from "./commands/Home";
import Welcome from "./commands/Welcome";
import History from "./commands/History";
import Projects from "./commands/Projects";
import Repo from "./commands/Repo";
import Resume from "./commands/Resume";
import Socials from "./commands/Socials";
import Theme from "./commands/Theme";
import Themes from "./commands/Themes";
import { OutputContainer, UsageDiv } from "./styles/Output.styled";
import { termContext } from "./Terminal";
import { useContext } from "react";
import { profile } from "../data/portfolio";
import TypedOutput from "./TypedOutput";

type Props = {
  index: number;
  cmd: string;
};

const Output: React.FC<Props> = ({ index, cmd }) => {
  const { arg } = useContext(termContext);

  const specialCmds = ["projects", "socials", "themes", "echo"];

  // return 'Usage: <cmd>' if command arg is not valid
  // eg: about tt
  if (!specialCmds.includes(cmd) && arg.length > 0) {
    const usage = `Usage: ${cmd}`;
    return (
      <UsageDiv data-testid="usage-output">
        <TypedOutput lines={[{ content: usage, text: usage }]} />
      </UsageDiv>
    );
  }

  return (
    <OutputContainer data-testid={index === 0 ? "latest-output" : undefined}>
      {
        {
          about: <About />,
          banner: <Banner />,
          clear: <Clear />,
          echo: <Echo />,
          education: <Education />,
          email: <Email />,
          gui: <Gui />,
          help: <Help />,
          history: <History />,
          home: <Home />,
          projects: <Projects />,
          pwd: <GeneralOutput>{profile.cwd}</GeneralOutput>,
          repo: <Repo />,
          resume: <Resume />,
          socials: <Socials />,
          theme: <Theme />,
          themes: <Themes />,
          welcome: <Welcome />,
          whoami: <GeneralOutput>{profile.visitor}</GeneralOutput>,
        }[cmd]
      }
    </OutputContainer>
  );
};

export default Output;
