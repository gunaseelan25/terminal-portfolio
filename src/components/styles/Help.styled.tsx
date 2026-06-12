import styled from "styled-components";

export const HelpWrapper = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

export const CmdList = styled.div`
  margin-bottom: 0.25rem;
`;

export const Cmd = styled.span`
  color: ${({ theme }) => theme.colors?.command};
  text-shadow: 0 0 7px rgba(255, 255, 255, 0.45),
    0 0 90px ${({ theme }) => theme.colors?.border};
`;

export const TerminalLink = styled.a`
  color: ${({ theme }) => theme.colors?.command};
  text-decoration: none;
  text-shadow: 0 0 7px rgba(255, 255, 255, 0.45),
    0 0 90px ${({ theme }) => theme.colors?.border};

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;

export const CmdDesc = styled.span`
  color: ${({ theme }) => theme.colors?.text[200]};
  margin-bottom: 0.75rem;

  @media (max-width: 550px) {
    display: block;
  }
`;

export const KeyContainer = styled.div`
  font-size: 0.875rem;
  margin-top: 1rem;
  color: ${({ theme }) => theme.colors?.keys};

  @media (max-width: 550px) {
    display: none;
  }

  div {
    margin-top: 0.25rem;
  }
`;
