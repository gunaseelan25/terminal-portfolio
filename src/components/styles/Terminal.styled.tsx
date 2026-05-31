import styled from "styled-components";

export const Shell = styled.main`
  min-height: calc(100vh - 32px);
  border: 2px solid ${({ theme }) => theme.colors?.border};
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors?.surface};
  box-shadow: rgba(0, 0, 0, 0.12) 0 1px 3px, rgba(0, 0, 0, 0.24) 0 1px 2px;
  overflow: hidden;
  transition: border-color 0.4s ease, background-color 0.4s ease;

  @media (max-width: 600px) {
    min-height: calc(100vh - 4px);
    border-width: 1px;
  }
`;

export const Bars = styled.div`
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  background-color: ${({ theme }) => theme.colors?.surface};
  font-family: "Pixelify Sans", "IBM Plex Mono", monospace;
  font-size: 1.25rem;
  transition: background-color 0.4s ease;

  @media (max-width: 600px) {
    font-size: 0.95rem;
  }
`;

export const BarTitle = styled.div`
  height: 36px;
  padding-left: 10px;
  color: ${({ theme }) => theme.colors?.body};
  background-color: ${({ theme }) => theme.colors?.border};
  line-height: 36px;
  transition: background-color 0.4s ease, color 0.4s ease;

  @media (max-width: 600px) {
    height: 28px;
    line-height: 28px;
  }
`;

export const BarStripe = styled.div<{ size: number; offset: number }>`
  height: ${({ size }) => size}px;
  margin-top: ${({ offset }) => offset}px;
  background-color: ${({ theme }) => theme.colors?.border};
  transition: background-color 0.4s ease;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 90px);
  max-height: calc(100vh - 90px);
  padding: 1rem 1.25rem 1.5rem;
  overflow-y: auto;
  overflow-x: hidden;
  line-height: 1.45rem;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 600px) {
    min-height: calc(100vh - 45px);
    max-height: calc(100vh - 45px);
    padding: 0.75rem 0.5rem 1rem;
    line-height: 1rem;
  }
`;

export const CmdNotFound = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors?.output};
`;

export const Empty = styled.div`
  margin-bottom: 0.25rem;
`;

export const MobileSpan = styled.span`
  line-height: 1.5rem;
  margin-right: 0.75rem;
  color: ${({ theme }) => theme.colors?.promptDefault};

  @media (min-width: 550px) {
    display: none;
  }
`;

export const MobileBr = styled.br`
  @media (min-width: 550px) {
    display: none;
  }
`;

export const Form = styled.form`
  @media (min-width: 550px) {
    display: flex;
  }
`;

export const Input = styled.input`
  flex-grow: 1;
  color: ${({ theme }) => theme.colors?.input};

  @media (max-width: 550px) {
    min-width: 85%;
  }
`;

export const Hints = styled.span`
  margin-right: 0.875rem;
  color: ${({ theme }) => theme.colors?.command};
`;
