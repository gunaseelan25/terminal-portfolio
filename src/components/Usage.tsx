import { UsageDiv } from "./styles/Output.styled";
import { projectIds, socialIds } from "../data/portfolio";
import TypedOutput from "./TypedOutput";

type Props = {
  cmd: "themes" | "projects" | "socials";
  marginY?: boolean;
};

const arg = {
  themes: { placeholder: "theme-name", example: "green" },
  projects: { placeholder: "project-no", example: `${projectIds[0]} github` },
  socials: { placeholder: "social-no", example: socialIds[0] },
};

const Usage: React.FC<Props> = ({ cmd, marginY = false }) => {
  const action = cmd === "themes" ? "set" : "go";
  const projectTargetHint = " [demo|github|docs]";
  const usage =
    cmd === "projects"
      ? `Usage: ${cmd} ${action} <${arg[cmd].placeholder}>${projectTargetHint}`
      : `Usage: ${cmd} ${action} <${arg[cmd].placeholder}>`;
  const example = `eg: ${cmd} ${action} ${arg[cmd].example}`;

  return (
    <UsageDiv data-testid={`${cmd}-invalid-arg`} marginY={marginY}>
      <TypedOutput
        lines={[
          {
            content: (
              <>
                {cmd === "projects" ? (
                  <>
                    Usage: {cmd} {action} &#60;{arg[cmd].placeholder}&#62;
                    {projectTargetHint}
                  </>
                ) : (
                  <>
                    Usage: {cmd} {action} &#60;{arg[cmd].placeholder}&#62;
                  </>
                )}
              </>
            ),
            text: usage,
          },
          { content: example, text: example },
        ]}
      />
    </UsageDiv>
  );
};

export default Usage;
