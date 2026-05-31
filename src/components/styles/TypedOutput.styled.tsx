import styled from "styled-components";

export const TypedBlock = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

export const TypedLine = styled.div<{
  delayMs: number;
  steps: number;
  preserve?: boolean;
  tone?: "normal" | "ascii";
}>`
  width: 0;
  max-width: 100%;
  max-height: 0;
  overflow: hidden;
  white-space: ${({ preserve }) => (preserve ? "pre" : "nowrap")};
  color: ${({ theme, tone }) =>
    tone === "ascii" ? theme.colors?.ascii : "inherit"};
  opacity: 0;
  animation: terminal-line-space 1ms linear ${({ delayMs }) => delayMs}ms
      forwards,
    terminal-line-visible 1ms linear ${({ delayMs }) => delayMs}ms forwards,
    terminal-line-type 0.5s steps(${({ steps }) => steps}, end)
      ${({ delayMs }) => delayMs}ms forwards;

  @keyframes terminal-line-space {
    to {
      max-height: 3rem;
    }
  }

  @keyframes terminal-line-visible {
    to {
      opacity: 1;
    }
  }

  @keyframes terminal-line-type {
    from {
      width: 0;
    }

    to {
      width: 100%;
    }
  }
`;

export const TypedSpacer = styled.div`
  min-height: 0.75rem;
`;
