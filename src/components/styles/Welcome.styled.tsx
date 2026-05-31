import styled from "styled-components";

export const HeroContainer = styled.div`
  display: flex;
  flex-wrap: wrap-reverse;
  gap: 1.5rem;

  @media (max-width: 932px) {
    margin-bottom: 1.5rem;
  }

  div {
    @media (min-width: 1024px) {
      flex: 1 1 0;
    }
  }
`;

export const PreName = styled.pre`
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors?.ascii};

  @media (max-width: 550px) {
    display: none;
  }
`;

export const PreWrapper = styled.div`
  text-align: center;
`;

export const PreNameMobile = styled.pre`
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors?.ascii};

  @media (min-width: 550px) {
    display: none;
  }
`;

export const PreImg = styled.pre`
  margin-top: 0.5rem;
  color: ${({ theme }) => theme.colors?.secondary};

  @media (max-width: 550px) {
    display: none;
  }
`;

export const Seperator = styled.div`
  margin-top: 0.75rem;
  margin-bottom: 0.75rem;
`;

export const Cmd = styled.span`
  color: ${({ theme }) => theme.colors?.command};
`;

export const Link = styled.a`
  color: ${({ theme }) => theme.colors?.link};
  text-decoration: none;
  line-height: 1.5rem;
  white-space: nowrap;
  border-bottom: 2px dashed ${({ theme }) => theme.colors?.link};

  &:hover {
    border-bottom-style: solid;
  }
`;
