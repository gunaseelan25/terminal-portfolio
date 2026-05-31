import React from "react";
import {
  TypedBlock,
  TypedLine,
  TypedSpacer,
} from "./styles/TypedOutput.styled";

export type TypedOutputLine = {
  content: React.ReactNode;
  text?: string;
  preserve?: boolean;
  tone?: "normal" | "ascii";
  spacer?: boolean;
};

type Props = {
  lines: TypedOutputLine[];
};

const getTextLength = (line: TypedOutputLine) => {
  if (line.text !== undefined) return line.text.length;
  if (typeof line.content === "string") return line.content.length;
  return 32;
};

const TypedOutput: React.FC<Props> = ({ lines }) => {
  return (
    <TypedBlock>
      {lines.map((line, index) => {
        if (line.spacer) {
          return <TypedSpacer key={`spacer-${index}`} />;
        }

        return (
          <TypedLine
            key={`${line.text ?? index}-${index}`}
            delayMs={40 * index}
            preserve={line.preserve}
            steps={Math.max(getTextLength(line), 1)}
            tone={line.tone}
          >
            {line.content}
          </TypedLine>
        );
      })}
    </TypedBlock>
  );
};

export default TypedOutput;
