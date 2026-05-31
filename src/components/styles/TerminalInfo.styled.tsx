import styled from "styled-components";

export const Wrapper = styled.span`
  display: inline-block;
  margin-right: 0.5rem;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors?.promptDefault};
`;

export const WebsiteName = styled.span`
  color: ${({ theme }) => theme.colors?.secondary};
`;

export const User = styled.span`
  color: ${({ theme }) => theme.colors?.primary};
`;
