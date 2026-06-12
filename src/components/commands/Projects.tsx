import { useContext, useEffect } from "react";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { TerminalLink } from "../styles/Help.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";
import { Project, projectIds, projects } from "../../data/portfolio";
import TypedOutput, { TypedOutputLine } from "../TypedOutput";

type ProjectTarget = "demo" | "github" | "docs";

const projectTargets: ProjectTarget[] = ["demo", "github", "docs"];
const linkLabel: Record<ProjectTarget, string> = {
  demo: "Demo",
  github: "GitHub",
  docs: "Docs",
};

const isProjectTarget = (value?: string): value is ProjectTarget =>
  projectTargets.includes(value as ProjectTarget);

const isProjectCommand = (currentCommand: string[]) =>
  currentCommand[0] === "projects" &&
  currentCommand[1] === "go" &&
  currentCommand.length >= 3 &&
  currentCommand.length <= 4 &&
  projectIds.includes(currentCommand[2]);

const getProjectUrl = (project: Project, target: ProjectTarget) =>
  target === "demo" ? project.url : project[target];

const getProjectLinkItems = (project: Project) =>
  projectTargets
    .map(target => {
      const url = getProjectUrl(project, target);
      return url ? { label: linkLabel[target], url } : null;
    })
    .filter((link): link is { label: string; url: string } => Boolean(link));

const getProjectLinksText = (project: Project) =>
  getProjectLinkItems(project)
    .map(({ label }) => label)
    .join(" | ");

const renderProjectLinks = (project: Project) =>
  getProjectLinkItems(project).map(({ label, url }, index, links) => (
    <span key={label}>
      <TerminalLink
        href={url}
        target="_blank"
        rel="noreferrer"
        onClick={event => event.stopPropagation()}
      >
        {label}
      </TerminalLink>
      {index < links.length - 1 ? " | " : ""}
    </span>
  ));

const projectLines: TypedOutputLine[] = [
  {
    content: (
      <ProjectsIntro>
        Selected project directories. Use the project number to open one.
      </ProjectsIntro>
    ),
    text: "Selected project directories. Use the project number to open one.",
  },
  ...projects.flatMap(project => [
    {
      content: <ProjectTitle>{`${project.id}. ${project.title}`}</ProjectTitle>,
      text: `${project.id}. ${project.title}`,
    },
    {
      content: <ProjectDesc>{project.desc}</ProjectDesc>,
      text: project.desc,
    },
    {
      content: <ProjectDesc>{renderProjectLinks(project)}</ProjectDesc>,
      text: getProjectLinksText(project),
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
    const projectId = currentCommand[2];
    const target = currentCommand[3] ?? "demo";

    if (index !== 0 || !rerender || !isProjectCommand(currentCommand)) {
      return;
    }

    const project = projects.find(({ id }) => id === Number(projectId));

    if (project && isProjectTarget(target)) {
      const url = getProjectUrl(project, target);
      url && window.open(url, "_blank");
    }
  }, [arg, currentInput, index, rerender]);

  /* ===== check arg is valid ===== */
  const checkArg = () => {
    const project = projects.find(({ id }) => id === Number(arg[1]));
    const target = arg[2] ?? "demo";

    return arg[0] !== "go" ||
      !projectIds.includes(arg[1]) ||
      arg.length > 3 ||
      !isProjectTarget(target) ||
      !project ||
      !getProjectUrl(project, target) ? (
      <Usage cmd="projects" />
    ) : null;
  };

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
