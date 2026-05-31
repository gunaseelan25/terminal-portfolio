import { useContext, useEffect } from "react";
import { checkRedirect, isArgInvalid } from "../../utils/funcs";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";
import { projectIds, projects } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

const projectLines: TypedOutputLine[] = [
  {
    content: (
      <ProjectsIntro>
        Selected project directories. Use the project number to open one.
      </ProjectsIntro>
    ),
    text: "Selected project directories. Use the project number to open one.",
  },
  ...projects.flatMap(({ id, title, desc }) => [
    {
      content: <ProjectTitle>{`${id}. ${title}`}</ProjectTitle>,
      text: `${id}. ${title}`,
    },
    {
      content: <ProjectDesc>{desc}</ProjectDesc>,
      text: desc,
    },
  ]),
];

const Projects: React.FC = () => {
  const { arg, history, index, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentInput = history[0] ?? "";

  /* ===== check current command is redirect ===== */
  useEffect(() => {
    const currentCommand = currentInput.trim().split(" ");
    if (
      index === 0 &&
      checkRedirect(rerender, currentCommand, "projects", projectIds)
    ) {
      projects.forEach(({ id, url }) => {
        id === parseInt(arg[1]) && window.open(url, "_blank");
      });
    }
  }, [arg, currentInput, index, rerender]);

  /* ===== check arg is valid ===== */
  const checkArg = () =>
    isArgInvalid(arg, "go", projectIds) ? <Usage cmd="projects" /> : null;

  return arg.length > 0 ? (
    checkArg()
  ) : (
    <div data-testid="projects">
      <ProjectContainer>
        <TypedOutput lines={projectLines} />
      </ProjectContainer>
      <Usage cmd="projects" marginY />
    </div>
  );
};

export default Projects;
